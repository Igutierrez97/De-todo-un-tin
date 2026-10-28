# De todo un Tin — tienda online

Proyecto fuente Next.js (App Router) + TypeScript, Supabase y CSS responsive. Incluye catálogo público, búsqueda, filtro por categoría y precio, carrito guardado en el navegador, formulario de pedido por WhatsApp, información pública y panel de administración con gestión de productos, categorías, imágenes y configuración.

## Requisitos
- Node.js 20.9 o superior
- Cuenta gratuita de Supabase, GitHub y Vercel

## Ejecutar localmente
1. Descomprime el ZIP y abre la carpeta en VS Code o IntelliJ.
2. Crea un proyecto en [Supabase](https://supabase.com).
3. En Supabase abre **SQL Editor → New query**, pega y ejecuta todo `supabase/schema.sql`.
4. En **Project Settings → API** copia la URL del proyecto y la clave pública `anon`/`publishable`.
5. Copia `.env.example` a `.env.local` y rellena:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_CLAVE_PUBLICA
   ```

6. En una terminal ejecuta:

   ```bash
   npm install
   npm run dev
   ```

7. Abre http://localhost:3000.

Sin variables válidas, la portada muestra un catálogo demostrativo y el panel administrativo explica que falta la conexión. No anuncies la tienda con datos de demostración.

## Crear el administrador
1. En Supabase entra en **Authentication → Users → Add user** y crea el usuario que solo tú controlarás. Desactiva el registro público si no necesitas otros usuarios.
2. Copia el UUID de ese usuario.
3. En SQL Editor ejecuta (sustituye el UUID por el real):

   ```sql
   insert into public.profiles (user_id, role)
   values ('UUID-REAL-DE-TU-USUARIO', 'admin')
   on conflict (user_id) do update set role = 'admin';
   ```
4. Abre `http://localhost:3000/admin` e inicia sesión.
5. Crea categorías y productos. Para las fotos, el bucket `product-images` se configura al ejecutar el SQL.
6. En **Tienda, pagos y entrega**, establece la dirección real de recogida, métodos de pago, tarifa de domicilio e instrucciones antes de publicar.

La protección de datos se apoya en RLS de Supabase. No compartas la clave `service_role` y no la incluyas en variables `NEXT_PUBLIC_`.

## Páginas
- `/` — catálogo, búsqueda por nombre, filtros por categoría y rango de precio.
- `/carrito` — modificar cantidades y eliminar artículos.
- `/pedido` — datos obligatorios del cliente, domicilio o recogida y apertura de WhatsApp con el pedido preformateado.
- `/informacion` — métodos de pago, dirección de recogida y detalles de entrega.
- `/admin` — acceso privado, productos/stock/fotos, categorías y configuración general.

## Publicar en Vercel
1. Crea un repositorio en [GitHub](https://github.com) y sube los archivos de este proyecto. No subas `.env.local`.
2. En [Vercel](https://vercel.com), selecciona **Add New → Project** e importa ese repositorio.
3. En **Environment Variables** configura `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` con los mismos valores de Supabase.
4. Pulsa **Deploy**. Vercel asignará una URL `*.vercel.app`.
5. Prueba la URL pública y asegúrate de haber actualizado datos de demostración, tarifas y dirección.

El plan gratuito está sujeto a límites y condiciones vigentes de Vercel y Supabase.

## Flujo del pedido y limitaciones
El pedido se prepara en un enlace `wa.me` al número `5355133787`; el cliente debe revisar y pulsar **Enviar** en WhatsApp. No existe cobro online ni se guarda una orden en el servidor. La cantidad se valida en la interfaz con el stock leído, pero no se reserva stock de forma transaccional: confirma disponibilidad antes de aceptar el pedido. La tarifa de domicilio está configurada como importe fijo por pedido. El catálogo no importa automáticamente información de Voypati: añade contenido propio o autorizado.
