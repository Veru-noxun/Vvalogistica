# VV Logística S.R.L. — Agencia Despachante de Aduana

Sitio web corporativo desarrollado con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** y **EmailJS**, usando la identidad cromática de la marca:
- Morado principal: `#651884`
- Naranja corporativo: `#FF8B00`

## Configuración de EmailJS

1. Crea una cuenta en [EmailJS](https://www.emailjs.com/) y configura un **Email Service** y un **Email Template**.
2. Variables sugeridas en tu plantilla de EmailJS:
   - `{{from_name}}` — Nombre del solicitante
   - `{{company}}` — Empresa o razón social
   - `{{from_email}}` — Correo de contacto
   - `{{phone}}` — Teléfono / WhatsApp
   - `{{operation_type}}` — Tipo de operación aduanera
   - `{{transport_mode}}` — Modalidad de transporte
   - `{{message}}` — Detalle de la mercancía o consulta
3. Copia `.env.example` a `.env.local` y completa tus credenciales:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=tu_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=tu_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=tu_public_key
```

## Ejecución local

```bash
npm install
npm run dev
```

