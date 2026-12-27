# Activar el login y la sincronización (Supabase)

Tardarás unos 10 minutos. Todo es gratis.

## 1. Crea el proyecto en Supabase

1. Entra en https://supabase.com y pulsa **Start your project** (puedes entrar con tu cuenta de GitHub).
2. **New project**: ponle de nombre `english-gym`, elige una contraseña para la base de datos (guárdala, aunque la app no la usa) y la región **West EU (Ireland)** o la que te quede más cerca.
3. Espera a que termine de crearse (1-2 minutos).

## 2. Crea las tablas

1. En el menú de la izquierda: **SQL Editor** → **New query**.
2. Copia todo el contenido de [`supabase/schema.sql`](supabase/schema.sql), pégalo y pulsa **Run**.
3. Debe decir "Success. No rows returned".

## 3. Cierra el registro público (solo entra quien tú autorices)

1. **Authentication** → **Sign In / Providers** (o **Providers** en algunas versiones).
2. Desactiva **Allow new users to sign up** y guarda.
   Así nadie puede crearse una cuenta por su cuenta.

## 4. Crea tu usuario (y el de quien quieras invitar)

1. **Authentication** → **Users** → **Add user** → **Create new user**.
2. Escribe el email y una contraseña, marca **Auto Confirm User** y pulsa **Create user**.
3. Autoriza su email en **SQL Editor**:
   `insert into public.allowed_users(email) values ('su-email@ejemplo.com');`
   (doble seguridad: sin estar en esta lista no puede leer ni guardar nada).
4. Cada usuario solo ve sus propias tarjetas.
5. Para quitarle el acceso a alguien: borra su usuario en esa lista y su email de `allowed_users`.

> También puedes pedirle a Claude que lo haga por ti.

## 5. Copia las claves a la app

1. **Project Settings** (rueda dentada) → **API** (o **Data API** / **API Keys**).
2. Copia la **Project URL** (algo como `https://abcd1234.supabase.co`).
3. Copia la clave **anon public** (o **publishable key**, empieza por `sb_publishable_` o `eyJ…`).
   ⚠️ **No** copies la `service_role` / `secret` key: esa nunca debe ir en la web.
4. Pásale ambas a Claude en el chat, o edita tú mismo [`js/config.js`](js/config.js) en GitHub:

```js
export const SUPABASE_URL = "https://abcd1234.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_...";
```

La clave anon/publishable es pública por diseño: la seguridad la dan las reglas de la base de datos (cada usuario solo puede leer y escribir sus filas) y que el registro esté cerrado.

## 6. Listo

Abre https://soyluisto.github.io/aprender-ingles/, entra con tu email y contraseña y cámbiala desde **Ajustes** si quieres.

Si antes usaste la app en modo local, exporta tus tarjetas desde **Ajustes → Exportar** antes de conectar Supabase e impórtalas después.

> Nota: los proyectos gratuitos de Supabase se pausan tras 7 días sin uso. Si pasa, entra en supabase.com y pulsa **Restore**. Usándola a diario no ocurre.

## 7. Corrección de frases con IA (flashcards)

En las flashcards puedes escribir o dictar una frase con cada palabra; al terminar la ronda, una IA las corrige. En **Hablar** tienes un tutor de conversación.
La IA se llama desde funciones del servidor de Supabase (`supabase/functions/correct-sentences`, `supabase/functions/tutor`, `supabase/functions/game` y `supabase/functions/exercises`), así la clave nunca está en la web.

Por defecto usa **Gemini de Google, en su capa gratuita** (sin tarjeta):

1. Entra en https://aistudio.google.com con tu cuenta de Google y pulsa **Get API key** → **Create API key**. Copia la clave (empieza por `AIza`).
2. En Supabase: **Edge Functions** → **Secrets** → **Add new secret**:
   - Name: `GEMINI_API_KEY`
   - Value: la clave que acabas de copiar.
3. Guarda. Ya funciona, no hay que volver a desplegar nada.

Notas:
- La capa gratuita tiene un límite de peticiones por minuto y por día (de sobra para uso personal: una ronda = una petición). Si se supera, la app avisa y basta con esperar.
- En la capa gratuita Google puede usar lo que envías para mejorar sus productos. De las tarjetas y los combates se envían la palabra, su significado y tu frase; en Stories, también el texto que pegues, así que no pegues nada confidencial.
- Modelos: las correcciones usan `gemini-3.8-flash` y el chat del tutor `gemini-3.5-flash-lite` (más rápido); si uno tarda o está saturado, se usa otro automáticamente. Se pueden cambiar con los secrets `GEMINI_MODEL` y `GEMINI_CHAT_MODEL`.
- El tutor solo funciona con Gemini (no con la clave de Claude).
- Las llamadas solo están disponibles para los emails con `can_call = true`: `update public.allowed_users set can_call = true where email = 'su-email@ejemplo.com';`
- Modo **Llamada** del tutor: usa Gemini Live (`gemini-3.8-live`, secret opcional `GEMINI_LIVE_MODEL`; voz con `GEMINI_LIVE_VOICE`, por defecto `Kore`). El servidor crea un token temporal de un solo uso; la clave nunca llega al navegador. Las llamadas duran como máximo 15 minutos.
- Alternativa de pago: si en lugar de `GEMINI_API_KEY` pones `ANTHROPIC_API_KEY` (clave de https://platform.claude.com), corrige Claude.

La función solo responde a usuarios con sesión iniciada cuyo email está en `allowed_users`.
El dictado por voz usa el reconocimiento del navegador: funciona en Chrome, Edge y Safari (no en Firefox).
