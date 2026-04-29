import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Screen } from "@/shared/ui/Screen";
import { colors } from "@/shared/constants/theme";
import { firebaseAuth } from "@/shared/lib/firebase";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mapAuthError(code: string): string {
  switch (code) {
    case "auth/invalid-email":
      return "El email no tiene un formato válido.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Credenciales inválidas. Revisa email y contraseña.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Intenta nuevamente en unos minutos.";
    case "auth/network-request-failed":
      return "No hay conexión de red. Verifica tu internet.";
    default:
      return "No se pudo iniciar sesión. Inténtalo nuevamente.";
  }
}

export function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEmailValid = emailRegex.test(email.trim());
  const isPasswordValid = password.length >= 6;
  const canSubmit = isEmailValid && isPasswordValid && !isLoading;

  const handleLogin = async () => {
    const normalizedEmail = email.trim();

    if (!emailRegex.test(normalizedEmail)) {
      setError("Ingresa un email válido antes de continuar.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      await signInWithEmailAndPassword(firebaseAuth, normalizedEmail, password);
    } catch (e: unknown) {
      const code = typeof e === "object" && e && "code" in e ? String(e.code) : "unknown";
      setError(mapAuthError(code));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Iniciar sesión</Text>
        <Text style={styles.subtitle}>Accede con tu cuenta de Firebase.</Text>

        <TextInput
          accessibilityLabel="Email"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="tu@email.com"
          style={styles.input}
          value={email}
        />
        <TextInput
          accessibilityLabel="Contraseña"
          onChangeText={setPassword}
          placeholder="********"
          secureTextEntry
          style={styles.input}
          value={password}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable
          accessibilityLabel="Botón iniciar sesión"
          accessibilityRole="button"
          disabled={!canSubmit}
          onPress={handleLogin}
          style={[styles.button, !canSubmit && styles.buttonDisabled]}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Entrar</Text>
          )}
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
  },
  button: {
    marginTop: 4,
    backgroundColor: "#2563EB",
    borderRadius: 8,
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    backgroundColor: "#93C5FD",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  errorText: {
    color: "#B91C1C",
    fontSize: 14,
  },
});
