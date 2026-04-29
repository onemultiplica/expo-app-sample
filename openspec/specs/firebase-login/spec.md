## ADDED Requirements

### Requirement: Usuario puede iniciar sesión con email y contraseña

El sistema MUST permitir a un usuario autenticado iniciar sesión introduciendo un email y una contraseña válidos registrados en Firebase Authentication, y MUST mostrar un error claro si las credenciales son inválidas o la red falla.

#### Scenario: Login exitoso

- **WHEN** el usuario introduce email y contraseña válidos y confirma el envío del formulario
- **THEN** el sistema MUST completar el inicio de sesión con Firebase Auth y MUST dejar la sesión disponible para el resto de la app

#### Scenario: Credenciales inválidas

- **WHEN** el usuario introduce email o contraseña incorrectos y confirma el envío
- **THEN** el sistema MUST mostrar un mensaje de error comprensible sin revelar si el email existe o no

### Requirement: Pantalla de login con estados de interfaz

El sistema MUST mostrar estados de interfaz para carga, error y campos vacíos o mal formateados en la pantalla de login.

#### Scenario: Indicador de carga durante autenticación

- **WHEN** el usuario envía el formulario de login
- **THEN** el sistema MUST mostrar un estado de carga hasta que la operación de Auth finalice o falle

#### Scenario: Email con formato inválido

- **WHEN** el usuario introduce un email con formato inválido e intenta enviar
- **THEN** el sistema MUST impedir el envío o MUST mostrar validación antes de llamar a Firebase

### Requirement: Inicialización única de Firebase

El sistema MUST inicializar la app de Firebase una sola vez por ejecución de la app y MUST reutilizar la instancia de Auth para las operaciones de login.

#### Scenario: Múltiples visitas a la pantalla de login

- **WHEN** el usuario navega a la pantalla de login más de una vez en la misma sesión de app
- **THEN** el sistema MUST no reconfigurar Firebase de forma duplicada de manera que genere errores o fugas
