# Política de privacidad — Presu

_Última actualización: 21 de diciembre de 2026._

Presu es una aplicación de escritorio de finanzas personales que funciona **principalmente
en tu equipo**. Tus **datos financieros** —cuentas, transacciones, extractos, presupuestos,
categorías— viven en tus dispositivos. Solo salen en texto legible para las funciones en la
nube que actives: lectura/categorización con IA, importación automática alojada y muestras
enmascaradas para construir lectores y el envío de un PDF que autorices por separado,
según se detalla abajo. Ese envío sigue desactivado mientras se valida la función.
Si activas la sincronización entre dispositivos, viajan **cifrados de
extremo a extremo** por un servidor que no puede leerlos. Si usas Familia, lo que eliges compartir
viaja cifrado a los dispositivos de las personas de tu espacio; ver «Familia: espacios compartidos».

Algunas funciones opcionales o del plan Pro usan servicios en la nube operados por Presu /
**Asimétrica** (Presu IA, licencias y pagos). En esos casos viaja únicamente el dato mínimo
que se describe abajo —nunca tu base de datos completa—. El texto enviado a Presu IA lleva
cédula y números de cuenta **enmascarados**. Las imágenes que eliges se transmiten como
archivo original porque no se pueden enmascarar a ciegas; cada sección explica cuándo ocurre
y qué se conserva.

## Qué datos se guardan y dónde

- Toda la información (cuentas, transacciones, extractos, presupuestos, categorías,
  configuración) se almacena en una base de datos SQLite local:
  `~/Library/Application Support/Presu/gastos.db` (macOS).
- Las credenciales sensibles (API keys, credenciales de Gmail, clave de licencia) se guardan
  cifradas con el llavero del sistema (el Llavero de macOS, DPAPI en Windows): una copia de la base
  de datos no basta para leerlas en otro equipo. Si en el futuro eliges el modo Gmail automático alojado,
  su autorización se guarda cifrada por separado en la nube como se explica abajo.
- **Importante:** la base de datos `gastos.db` y sus backups se guardan **sin cifrar** en
  disco (solo las credenciales se cifran). Si te preocupa el acceso físico a tu equipo, activa
  el cifrado de disco del sistema (FileVault en macOS, BitLocker en Windows). Está en
  evaluación cifrar también la base de datos en una versión futura.
- **En el celular** pasa lo mismo: tus datos viven en una base de datos dentro de la app,
  **sin cifrar** en el aparato. Protégelo con un código de bloqueo.
- Cuando un extracto no se pudo leer, Presu guarda en tu aparato el nombre del archivo y la huella de su formato, para avisarte cuando ya sepa leerlo. Ese nombre no sale de tu aparato.
- **Los respaldos de tu teléfono** (los hace el sistema, no Presu):
  - En **Android**, tus datos de Presu **no** entran al respaldo de Google ni pasan a un teléfono
    nuevo con el traspaso del sistema. Solo viajan ajustes internos de la app, sin ninguno de tus
    datos. Si cambias de celular, tus movimientos vuelven con tu cuenta de Presu (ver
    «Sincronización entre tus dispositivos»).
  - En **iPhone**, si tienes encendido el respaldo de iCloud, la base de Presu **sí** entra en él,
    como los datos de tus otras apps. Apple guarda ese respaldo cifrado, pero con la protección
    estándar de iCloud las llaves las tiene Apple. Si activas la **Protección avanzada de datos**
    de iCloud, solo tus aparatos pueden abrirlo. También puedes sacar a Presu del respaldo de
    iCloud en los ajustes de iCloud de tu iPhone.
- Por defecto, el texto de los extractos se procesa **en tu equipo**. Si activas la importación automática alojada,
  el adjunto candidato existe en memoria del servicio durante el intento y no se conserva allí. En escritorio,
  Presu conserva el **original completo** —el PDF, o el texto del mensaje de tu banco por correo—, incluidos
  identificadores y números impresos, cifrado en un archivo local con una llave que protege el llavero de tu sistema,
  para poder reintentar o auditar la lectura. Se elimina tras el plazo que eliges en **Ajustes » Tus datos » Los PDF
  de tus extractos** (1 a 365 días). Puedes borrar tus datos cuando quieras desde **Ajustes » Tus datos » Borrar**:
  «Borrar movimientos y cuentas» o «Dejar Presu como nuevo». Antes de borrar, Presu guarda una **copia de seguridad en
  tu equipo**, que no se borra sola (se conservan las 10 más recientes); para no dejar ninguna, borra también la carpeta
  de Presu (ver «Tus controles»). En el celular,
  la copia temporal creada al elegir un PDF local se elimina al terminar el intento; el archivo
  original que elegiste en Archivos sigue bajo tu control.
- En el celular también puedes elegir un PDF de tu extracto y leerlo **en el aparato**:
  el archivo se abre y se lee en el celular, **no sale de él** y Presu **no guarda una
  copia**; se guarda solo lo leído (los movimientos y el resumen del extracto), igual que
  cualquier otro dato tuyo. Esta lectura no necesita el permiso de procesamiento alojado,
  porque nada se envía. Si el extracto tiene contraseña, se usa en el celular para abrirlo
  y no viaja a ningún lado en esa lectura; se guarda en el llavero seguro del aparato para no
  volver a pedírtela. Solo sale del celular si tú la eliges para abrir un extracto que llegó por
  correo (ver «Contraseña de un extracto que llegó por correo»).
- **Widgets.** Para que los widgets de Presu puedan mostrar cómo va tu mes, Presu guarda en tu celular un
  resumen chico: lo que llevas, tu tope, tus sobres, lo próximo que vence, tus últimos movimientos
  (comercio, monto y cuenta) y las categorías que más usas para anotar. Ese resumen no lo enviamos a ningún
  servidor y **no** entra a los respaldos del teléfono, ni al de iCloud ni al de Google. Se borra
  cuando usas «Borrar los datos de este celular». Un widget se ve sin pasar por el bloqueo de Presu,
  también en la pantalla de bloqueo del teléfono si lo pones ahí. En la pantalla de bloqueo, el widget
  de últimos movimientos solo dice cuántos tienes por revisar, nunca comercios ni montos. Los widgets
  que muestran plata tienen la opción «Ocultar montos».

## Sincronización entre tus dispositivos (opcional, gratis)

Si activas la sincronización (para usar Presu en más de un computador o con la app del
celular), tus datos viajan entre tus dispositivos a través de un servidor intermedio
("relay") operado por Presu en Cloudflare. Cómo funciona:

- **Cifrado de extremo a extremo, de conocimiento cero.** Cada cambio se cifra
  (AES-256-GCM) **en tu dispositivo** con una llave que solo tus dispositivos conocen,
  derivada de tu frase de acceso. El servidor almacena únicamente los blobs cifrados: **no
  puede leer tus montos, comercios, cuentas, ni ningún contenido financiero**, y nosotros
  tampoco.
- **Qué viaja (cifrado):** tus movimientos, cuentas, categorías, presupuestos, deudas y
  ajustes relacionados — incluido, para movimientos detectados por correo, el **asunto y el
  remitente** del correo bancario (para que en tus otros dispositivos se vea de qué banco
  vino). Nunca el cuerpo del correo.
  Si escribes tu nombre en **«Tu cuenta»** del celular, también viaja ese nombre: así tus otros aparatos lo
  muestran. «Quitar mi nombre» lo quita en todos.
  Si eliges una foto en **«Tu cuenta»** del celular, también viaja esa foto, como una miniatura de hasta
  24 KB: así tus otros aparatos la tienen. Viaja cifrada como lo demás; nuestro servidor no la puede ver.
  «Quitar foto» la quita en todos. Ver «Tu foto en «Tu cuenta»», en «Presu IA».
  También viajan las cuentas que marcaste «No es mía». De cada una viajan el banco, el tipo, los
  últimos cuatro dígitos, el nombre que tenía, si salió de un correo o de un extracto, y la fecha.
  Si la olvidas, viaja también la fecha en que la olvidaste: olvidarla no la borra, la deja sin efecto.
  Así tus otros dispositivos también ignoran los mensajes del banco de esa cuenta. Lo que Presu guarda además de
  esa marca está en «Cuentas que marcaste como «No es mía»», más abajo.
- **Qué NO sale de cada dispositivo por la sincronización:** los PDF de tus extractos y su vínculo con cada
  movimiento, tus credenciales de correo local, y el estado local de revisión de duplicados.
  La importación automática alojada es una excepción que activas y puedes revocar. El envío directo de un PDF,
  cuando se habilite, tendrá una autorización documental específica para ese archivo.
- **Qué ve el servidor (sin cifrar):** metadatos mínimos para operar el servicio — un
  identificador de tu cuenta y de cada dispositivo, marcas de tiempo y el tamaño de los
  bloques. Nada del contenido. Aun así, esos metadatos dejan ver dos cosas:
  - **Cuándo y cuánto usas Presu:** la hora de cada cambio y cuántos cambios sube cada
    dispositivo, aunque no qué cambió.
  - **El largo de lo que va cifrado:** el tamaño de un bloque deja ver, más o menos, el largo
    de lo que lleva adentro (por ejemplo, cuántas cifras tiene un monto o cuántas letras el
    nombre de un comercio), nunca el valor.
  - **Qué dispositivos tienes:** para mostrarte «Tus aparatos», el servidor guarda de cada
    dispositivo su sistema y su modelo de fábrica (por ejemplo, «iOS» e «iPhone 15»; nunca el
    nombre que le pusiste) y la fecha de su última sincronización, con una precisión de una
    hora. También guarda qué funciones de la sincronización entiende la versión de Presu de ese
    dispositivo (por ejemplo, «estado_compacto»), para no usar una que una versión vieja no sabe
    leer. Cuando desvinculas un dispositivo, sale de esa lista.
  - **Cuándo se compactó tu historial:** si un dispositivo tuyo compacta el historial de la
    sincronización (ver «El historial cifrado de la sincronización», más abajo), el servidor ve
    cuándo pasó, en cuántas partes cifradas quedó, cuánto ocupa en total y un número que cuenta las
    compactaciones. No ve qué tiene adentro.
- **Dónde se guarda lo cifrado:** lo que sube cada dispositivo, cifrado, se guarda en el servidor en un
  almacén solo para tu cuenta, aparte de las cuentas de otras personas. Ese almacén guarda lo mismo de
  arriba: los bloques cifrados, su marca de tiempo y su tamaño. Si borras tu cuenta, se vacía.
- **Aviso de cambios nuevos (mientras Presu está abierto):** con la app abierta (en el celular,
  cuando está en pantalla), cada dispositivo mantiene una conexión con el servidor para enterarse
  enseguida de que otro dispositivo tuyo subió algo. Por esa conexión **solo viaja un número de
  secuencia**, nunca contenido. Para eso el servidor recuerda, por cuenta, ese número y qué
  dispositivos están conectados en ese momento (lo olvida al desconectarse). Para abrir la conexión
  se usa una credencial que vence en un minuto y sirve una sola vez. Si borras tu cuenta, estas
  conexiones se cierran.
- **Novedades de Presu (avisos al celular):** si enciendes «Novedades» en el celular, el servidor
  guarda, por celular, el identificador que Apple o Google le dan para recibir avisos, el sistema
  (iOS o Android), el identificador del celular, tu cuenta si el celular está vinculado (si no lo
  está, queda sin cuenta), una huella de una clave que el celular crea para poder borrar o cambiar
  solo su propio registro (la huella es un resumen; la clave misma no se guarda), y las fechas de
  registro y de la última vez que el celular lo renovó. Sirve para una sola cosa: enviarte los
  avisos de producto de Presu que tú encendiste. No lleva montos, movimientos ni nada de tus
  finanzas. Se borra cuando apagas «Novedades», cuando desvinculas el celular o sales de «Tus
  aparatos», cuando cierras sesión, cuando borras tu cuenta, cuando Apple o Google dicen que el
  identificador ya no sirve, y cuando el celular lleva 60 días sin renovarlo (lo renueva cada
  7 días mientras abras Presu).
  Por cada aviso que el equipo manda, el servidor anota a quién le tocó (tu cuenta o, si el celular
  no está vinculado, el identificador del celular), cuándo y qué pasó (llegó, se saltó porque ya
  recibiste uno esa semana, no había celular o falló). Sirve para no mandarte el mismo aviso dos
  veces ni más de uno por semana. Se borra a los 90 días y cuando borras tu cuenta. Si el equipo
  te manda un aviso solo a ti, ese envío guarda tu correo para saber a quién va; se borra con tu
  cuenta.
- **Desactivarla:** en el escritorio, Ajustes » Sincronización » Apagar la sincronización; en el
  celular, Tu cuenta » Respaldo » Desvincular este celular. Tus datos locales quedan intactos en
  cada dispositivo.

## Familia: espacios compartidos (opcional)

Familia te deja compartir parte de tus finanzas con las personas que elijas, por ejemplo tu
pareja: un **espacio** del hogar. Es opcional y no se enciende solo. Crear un espacio exige un
plan que lo traiga; entrar a uno con una invitación, no.

- **Al entrar no compartes nada.** Eliges qué compartir, categoría por categoría (o una
  subcategoría sola, sin el resto de su categoría) y cuenta por cuenta, y antes de guardar ves
  exactamente lo que verán los demás. Puedes cambiarlo o quitarlo
  cuando quieras. «Qué ve el hogar de mí» muestra lo que compartes hoy.
- **Qué pueden ver los demás**, según lo que elijas:
  - **Resumen** de una categoría: el total de cada día. En una categoría con una compra al día,
    ese total es casi el monto de cada compra; la vista previa te lo dice.
  - **Detalle** de una categoría: cada movimiento, con su fecha, su monto, el comercio, tu nota,
    los últimos cuatro dígitos de la cuenta, la subcategoría y de dónde salió (extracto, correo
    o a mano).
  - **Una subcategoría sola**: lo mismo que una categoría, con resumen o con detalle, pero solo de
    esa subcategoría. Lo demás de su categoría no se ve, salvo lo que también elijas compartir. En
    una subcategoría con un pago al mes, el total de ese día es el monto del pago; la vista previa
    te lo dice.
  - **Un movimiento privado**, dentro de una categoría con detalle: solo su fecha y su monto.
  - **Una cuenta**: «Solo el saldo» comparte el saldo y el cupo usado; «Saldo y movimientos»
    comparte además sus movimientos, con el detalle de arriba. El número entero de la cuenta y el
    nombre que le pusiste no se comparten.
  - Además: el nombre con el que apareces (al crear un espacio o entrar a uno, viene escrito con el nombre de
    **«Tu cuenta»**, si lo escribiste; puedes cambiarlo, y lo que escribas ahí no cambia el de «Tu cuenta»), tus comentarios, los topes y los pagos fijos del hogar
    que pongas, y si permites el aviso de cada gasto tuyo.
  - **Las categorías del hogar** que crees, a las que les cambies el nombre o que quites (por
    ejemplo «Colegio» o «Mascotas»): su nombre, si está quitada y quién hizo el último cambio. Las
    ven todos los miembros del espacio. Quitar una no borra lo que ya va ahí.
  - **Repartir los gastos**, si lo acuerdan: las propuestas de reparto de una categoría del hogar
    (qué porcentaje pone cada uno y desde qué día) y el sí de cada uno; en cada gasto repartido, o
    en el total del día, cuánto le toca a cada miembro (y lo que le tocaba antes, si cambió); los
    pagos que se hacen entre ustedes (quién pagó a quién, cuánto y qué día); y lo que ya se debían
    antes de Presu, con la nota que le pongas. Cuánto le toca a cada uno viaja solo cuando todos
    los afectados aceptaron repartir esa categoría.
  - **Un gasto que marcas «De los dos» o «De <otra persona>»**: su fecha, el monto total, cuánto le
    toca a cada uno y la nota que le dejas. La nota viene escrita con el nombre del comercio, y la
    puedes cambiar o borrar antes de guardar. **Este gasto viaja aunque no compartas su
    categoría**: lo marcas tú, gasto por gasto. Nunca viajan la cuenta, los últimos cuatro dígitos
    ni el texto del banco. Si la otra persona responde «No es así», viaja su respuesta con su nota.
    Si quitas la marca, el registro se borra del espacio.
- **Cifrado de extremo a extremo.** Lo que compartes se cifra **en tu dispositivo** (AES-256-GCM)
  con una llave del espacio que solo tienen sus miembros, y se firma con una llave que sale de tu
  frase de acceso. Cada miembro recibe la llave del espacio cifrada para él. El servidor guarda
  solo lo cifrado y **no puede leer montos, comercios, notas, categorías (tampoco los nombres de
  las categorías del hogar), días, comentarios, el nombre del espacio ni los nombres de las
  personas**.
- **Qué ve el servidor (sin cifrar):** lo mínimo para operar el espacio:
  - quiénes son miembros de cada espacio (el identificador de su cuenta), quién es el dueño, si
    el espacio está activo o en pausa, y desde cuándo es miembro cada uno;
  - cuándo cambió la llave del espacio, lo que deja ver que alguien salió o lo sacaron;
  - las invitaciones: quién invitó, cuándo vencen, quién se postuló y cuándo se usaron. **No
    guarda el correo** de nadie: la invitación la mandas tú;
  - las llaves públicas de cada persona;
  - de cada dato compartido: quién lo publicó, un identificador opaco que no dice qué es, cuántas
    veces cambió, si se borró, su tamaño y la hora en que llegó. En los topes, los ajustes, los
    pagos fijos del hogar, las categorías del hogar, las propuestas de reparto, su aceptación y lo
    que ya se debían viaja también la hora del reloj de tu dispositivo, para que el servidor no
    acepte uno con la fecha adelantada;
  - qué dispositivo tuyo está publicando en cada momento;
  - si alguna vez compartiste una subcategoría sola, marcaste un gasto «De los dos» o respondiste
    «No es así», y desde cuándo. Con esa marca, el servidor no le da el turno de publicar a un dispositivo tuyo con una
    versión de Presu que no entiende eso: esa versión borraría lo que compartiste. No dice cuál
    subcategoría, cuál gasto ni en qué espacio. Se borra con tu cuenta;
  - qué entiende la versión de Presu del dispositivo que pide el turno de publicar (por ejemplo,
    los gastos marcados). Los miembros del espacio también lo reciben, cifrado como el resto: así
    Presu ofrece marcar un gasto solo cuando todos lo entienden.
  Para que esa hora no delate la hora de cada compra, tu dispositivo publica entre 2 y 10 minutos
  al azar después de un cambio, y solo con Presu abierto.
- **Lo que queda en los dispositivos de los demás.** Lo que compartes se guarda en los
  dispositivos de los miembros. Si dejas de compartir algo o sales del espacio, sus dispositivos
  lo borran al enterarse. **No podemos prometer** que nadie lo haya visto antes, ni que no le haya
  tomado una captura de pantalla.
- **Un gasto que otra persona marca «De los dos» o «De ti».** Tu parte entra a tu mes desde que
  la marca, como «Tu parte»: suma a tu total del mes y, si le pones una categoría, a esa categoría
  y a su tope. Pasa solo en un espacio donde aceptaste contar los gastos que marquen «De los dos»,
  y no tienes que aceptar cada gasto. Si no es así, tocas «No es así» en su detalle: deja
  de sumar en tu mes y en lo que se deben, y la otra persona ve tu respuesta. «Deshacer» la vuelve
  a contar. La categoría que le pones es tuya: viaja entre tus dispositivos por la sincronización y
  nunca al espacio, así que la otra persona no la ve.
- **Salir es inmediato** y funciona siempre, también con el espacio en pausa: el servidor borra
  todo lo que publicaste en ese espacio, y tus dispositivos olvidan lo que bajaron de él. Hay un
  botón para salir de todos los espacios a la vez. Si el dueño te saca, pasa lo mismo, y la llave
  del espacio cambia para los que quedan.
- **Avisos en el celular.** Los arma tu propio dispositivo con lo que ya bajó; el servidor no
  manda avisos de Familia. **En la pantalla bloqueada dicen solo «Hay novedades en Familia.»**: ni
  montos, ni nombres, ni comercios. El aviso de cada gasto de otra persona sale solo si esa persona
  lo permitió y tú lo encendiste, y cada uno lo puede retirar. Cuando llega una «Tu parte» nueva,
  tu dispositivo te avisa, si tienes encendidos los avisos de ese espacio; tocarlo te muestra lo que llegó.
- **Nadie te controla con esto.** Lo que se publica no es en tiempo real, nada de lo tuyo se
  comparte ni se amplía sin que lo elijas, y el aviso de cada gasto exige el sí de quien gasta. Lo
  que otra persona marca puede sumar a tu mes sin que lo aceptes, y tú lo quitas con «No es así».
- **Tus decisiones de Familia** (qué compartes, con quién, tus comentarios) viajan entre tus
  dispositivos por la sincronización, cifradas como el resto (ver «Sincronización entre tus
  dispositivos»).

## Cuentas que marcaste como «No es mía»

Cuando le dices «No es mía» a una cuenta (la tarjeta delegada del negocio, la de un familiar), Presu
deja de mostrártela y de contarla en tus cifras, pero **no la borra**: la guarda aparte, por si te
equivocas. Mientras la tengas ahí, Presu **conserva** y, si tienes la sincronización activa,
**sincroniza cifrado de extremo a extremo** (como todo lo demás) lo siguiente:

- **Qué se guarda:** la cuenta y todos sus movimientos, con lo que cuelga de ellos (partidos de un
  movimiento, etiquetas, enlaces de traslado, cortes, planes de cuotas y saldos), con las categorías y
  los nombres que tenían; y el nombre con que Wallet la conoce, si lo tenía. Los mensajes del banco que lleguen de
  esa cuenta (correo, SMS, notificación del banco, Apple Pay, Atajos) se siguen guardando aparte, en
  silencio, cada uno en el dispositivo que lo leyó: **esos mensajes no se sincronizan**.
- **Qué no se guarda:** los extractos del escritorio y sus archivos se borran como si la cuenta se
  hubiera borrado; de ellos solo quedan sus movimientos.
- **Dónde:** en cada uno de tus dispositivos y, cifrado, en el historial de la sincronización. El
  respaldo completo (backup) también lo incluye, porque es una copia de la base de datos.
- **Hasta cuándo:** hasta que elijas una de las dos salidas, en Cuentas » No son tuyas.
  **«Volver a contarla»** devuelve la cuenta con todo lo suyo. **«Borrar lo guardado»** vacía todo
  lo guardado de esa cuenta en todos tus dispositivos: sus movimientos, lo que cuelga de ellos, los
  mensajes del banco retenidos y su nombre en Wallet. **Todo, salvo la llave del «No es mía» y la fecha del primer
  movimiento guardado**, que se quedan en el registro de la cuenta guardada. La llave se deriva del
  banco, el tipo y los últimos cuatro dígitos que ese «No es mía» ya guarda, y la fecha es solo un día:
  sirven para que Presu siga ignorando esa cuenta y para saber desde cuándo mirar.
  «Volver a contarla» conserva las mismas dos.
- **Mientras dura la marca,** un pago tuyo a esa cuenta cuenta como gasto en vez de como traslado.
  Eso es un dato de tus movimientos, no de la cuenta ajena. Al tocar «Olvidar» en el «No es mía» o
  «Volver a contarla», Presu lo devuelve a traslado en ese momento, en el dispositivo donde lo hiciste, y
  ese cambio viaja cifrado a tus otros dispositivos con la sincronización. Si ese dispositivo todavía no
  se puso al día con la sincronización desde que lo abriste, lo devuelve en su siguiente repaso
  (una importación, un mensaje del banco o un movimiento que anotes).

**Lo que «Borrar lo guardado» no quita:**

- **El historial cifrado de la sincronización.** Cada dispositivo y el servidor conservan los cambios
  anteriores como bloques cifrados que solo tus dispositivos pueden leer. Borrar lo guardado agrega el
  cambio que vacía la cuenta; no reescribe ese historial. Entre otras cosas, el nombre con que Wallet
  conocía la tarjeta puede quedar en el historial local de sincronización de tu dispositivo: Presu lo
  lee de ahí para seguir ignorando, en tu otro celular, los mensajes de Apple Pay de esa tarjeta.
  Cuando un dispositivo tuyo compacta ese historial, en el servidor los cambios anteriores se
  reemplazan por el estado vigente de tus datos, cifrado igual. Lo reemplazado se guarda 30 días en
  una papelera, por si hay que deshacer la compactación, y después se borra. En tus dispositivos el
  historial sigue completo, también lo borrado, hasta que una versión futura lo compacte allí.
- **Los respaldos que ya hiciste.** Una copia de la base de datos hecha antes sigue teniendo la cuenta.
- **Un original de extracto en el escritorio.** Si importaste un PDF de esa cuenta, su copia cifrada
  en la carpeta privada de Presu sigue ahí, sin la cuenta ni los movimientos, hasta que venza su plazo
  de retención (ver «Originales locales y retención»). Presu revisa los plazos al abrir el escritorio y
  una vez al día mientras está abierto, y borra el original vencido en esa revisión. En la base quedan
  además el registro de ese documento (su nombre de archivo, que puede nombrar el banco o los últimos
  cuatro, y su huella), marcado como vencido cuando se borra el original, y el historial de sus lecturas.
- **Las propuestas descartadas en el celular.** Un correo de esa cuenta que el celular ya había leído
  queda en su lista local de propuestas como «descartada», igual que la de cualquier cuenta que
  rechazaste. No se sincroniza.

Si quieres que nada de esto quede, además de «Borrar lo guardado» puedes borrar los datos de ese
dispositivo (ver «Tus controles») y no restaurar respaldos anteriores.

## Integraciones opcionales (las activas tú)

- **Gmail local (opcional):** si la conectas, Presu lee tus correos con permiso de solo lectura
  (`gmail.readonly`) únicamente para detectar notificaciones de transacciones y extractos
  bancarios. Los datos se procesan en tu equipo. Además, mientras guardas la llave de tu Presu con
  un correo que ya conectaste en el escritorio (por Gmail o con contraseña de aplicación), busca
  también el **correo de Presu con tu código** (de hola@presu.io), para usarlo sin pedirte que lo
  copies; no guarda ni ese correo ni el código, y lo lee en tu equipo.
- **Gmail automático alojado (todavía no activo en producción):** cuando esté disponible, puedes
  autorizarlo por separado para que Presu busque correos bancarios aunque la aplicación esté
  cerrada. Después de la autorización de Google, la búsqueda es automática; no tienes que enviar
  cada correo. El servidor usa consultas limitadas a remitentes bancarios conocidos, asuntos
  concretos o la etiqueta `Presu`; no barre tu correspondencia personal para decidir qué leer.
  Conserva el refresh token con cifrado por sobre en almacenamiento separado, nunca el access
  token, y reemplaza tu dirección por un HMAC no reversible. Durante el descubrimiento guarda
  solo identificadores opacos de candidatos hasta 30 días. Cuando la lectura alojada se active,
  descargará únicamente esos candidatos bancarios para extraer la transacción o el extracto y
  entregar a tus dispositivos una propuesta cifrada de extremo a extremo. La autorización tiene
  vencimiento rodante máximo de 180 días mientras siga activa; al desconectar Presu intenta revocar
  la concesión en Google y borra credencial, HMAC, cursor y candidatos alojados aunque Google no esté
  disponible. También puedes retirar el acceso desde los controles de tu cuenta Google.
  Si encendiste Presu IA para los extractos que no entiendo, ver «Extractos que el servicio alojado no
  entiende».
  Esta ingesta alojada no convierte el correo o el PDF en una muestra para construir lectores. En
  desktop, ese aporte tiene un permiso separado junto al importador y puede retirarse sin apagar la
  conexión de correo.
- **Outlook automático alojado (todavía no activo en producción):** funciona con el mismo permiso separado y la
  misma frontera de datos mediante Microsoft Graph. Puedes desconectarlo en Presu o retirar el acceso desde tu cuenta
  Microsoft.
- **Tus correos leídos en el celular (opcional):** si conectas uno o varios, el celular entra a cada buzón con ese
  correo y una **contraseña de aplicación** que creas en tu proveedor solo para Presu. Cada
  contraseña se guarda en el llavero seguro de **este** aparato: no se envía a Presu, no viaja por el sync ni en
  copias de seguridad. Con **Outlook o Hotmail** no se usa contraseña de aplicación: entras con tu cuenta de
  Microsoft, y Microsoft le da a este celular el permiso para leer tu correo por IMAP. Ese permiso se guarda en el
  llavero seguro de **este** aparato, no se envía a Presu y Presu abre el buzón en solo lectura. Puedes retirarlo
  desde tu cuenta de Microsoft cuando quieras. El celular abre el buzón en **solo lectura** (no marca nada como leído), busca los
  remitentes de **mensajes y de extractos** de tu banco y los correos de **pagos aprobados de Wompi** (la pasarela de
  pagos: dicen el comercio, el monto y los últimos cuatro de la tarjeta). Para encontrar un banco que todavía no
  conoce, busca también los correos con ciertas palabras en el asunto, igual que el escritorio (ver «Cómo encuentra
  un banco que todavía no conoce», en «Datos de tu cuenta de Google (Gmail)»). Mientras creas tu cuenta de Presu con ese
  mismo correo, busca también el **correo de Presu con tu código** (de hola@presu.io), para usarlo sin pedirte que lo
  copies; no guarda ni ese correo ni el código. Los lee en el aparato: **el correo no pasa por ningún
  servidor de Presu**, salvo lo que se explica en «Presu IA» si enciendes **«Leer correos con Presu IA»**, que viene
  apagado, y los asuntos y comienzos tapados que explica «Revisión de remitentes nuevos con IA (TypeSafe)», que
  viene encendida. **Un extracto adjunto se abre en este celular con la clave que guardaste en su llavero** (la misma de
  «Leer un extracto PDF»); **el PDF no se envía a Presu ni se guarda: solo queda el resultado.**
  Para encontrarlo otra vez, el celular anota en el aparato la carpeta y el número del correo del que salió cada
  extracto; esa nota no viaja a tus otros aparatos ni a Presu. Si un extracto que este celular leyó quedó sin
  cuadrar y una versión nueva de Presu lo lee mejor, el celular vuelve a bajar ese adjunto de tu correo, lo lee
  aquí con la misma clave y tampoco lo guarda.
  Cada movimiento leído entra directo a tus movimientos, con la misma regla del escritorio para reconocer la cuenta
  y no duplicar lo que ya estaba; si no reconoce la cuenta, crea una nueva **sin confirmar**, fuera de tus totales
  hasta que la confirmes. Junto al movimiento guarda la identidad del correo del que salió (su `Message-ID`, para no
  importarlo dos veces), y en el aparato, la fecha de la última lectura. Al desconectar un correo, Presu borra su
  contraseña de este celular; lo ya leído se queda. También puedes borrar la contraseña de aplicación desde tu proveedor en
  cualquier momento.
- **PDF elegido en el celular:** la acción principal lo lee en el propio aparato, sin conectar correo ni enviarlo al
  servicio alojado. La copia temporal del selector se borra al terminar; el original en Archivos sigue bajo tu control.
  Presu conserva el resultado financiero local, no el PDF original. Si el formato no se reconoce, debes volver a
  elegir el archivo cuando haya un lector compatible.
- **PDF alojado elegido por ti:** primero eliges el archivo y ves una
  explicación específica antes de autorizar su envío. El permiso es para **ese PDF y ese dispositivo**, vence en
  30 minutos y puedes revocarlo. Conectar Gmail u Outlook no lo concede, y este permiso no conecta tu correo.
  Presu enviará el **PDF completo sin enmascarar** y, si hace falta para abrirlo, la contraseña que escribas, al
  servicio alojado para leer el extracto; por eso sus datos financieros sí serán legibles para ese servicio durante
  el procesamiento. No guardamos el PDF ni su contraseña como muestra. El resultado se entrega cifrado para tu
  dispositivo y la entrega temporal vence en 30 minutos. Los movimientos incorporados se guardan en tu
  aparato. Si revocas el permiso, no habrá nuevas entregas, pero no se borran los movimientos ya incorporados.
  Si el trabajo vence o el formato no se reconoce, debes volver a elegir el archivo para otro intento.
  Si encendiste Presu IA para los extractos que no entiendo, ver «Extractos que el servicio alojado no
  entiende».
  Para aplicar el límite mensual de extractos del servicio alojado, Presu cuenta cuántos leyó para tu
  cuenta cada mes: guarda solo ese número, sin el contenido ni el nombre del archivo, y lo borra con tu cuenta.
  El endpoint heredado de subida sigue cerrado; los adjuntos bancarios autorizados por correo usan su propio flujo.
- **Contraseña del PDF elegido en el celular:** si un extracto tiene contraseña —en Colombia suele ser tu cédula—,
  el celular te la pide y la guarda en el llavero seguro sólo cuando abre el documento **localmente**. La clave no
  sale del aparato en esa lectura; si no abre el extracto, Presu la olvida. Si eliges el procesamiento alojado,
  la contraseña que escribas se envía para ese intento y no se guarda en el llavero.
- **Contraseña de un extracto que llegó por correo:** si un extracto que Presu encontró en tu Gmail u
  Outlook con la importación alojada está protegido con contraseña, el celular te ofrece abrirlo. Solo
  cuando tocas «Abrir», la contraseña —la que escribas o la que guardaste en el llavero— se envía al
  servicio alojado para ese intento. El servicio vuelve a descargar ese adjunto de tu correo con el
  permiso que ya diste, lo abre en memoria y no guarda ni la contraseña ni el PDF. El celular nunca la
  envía por su cuenta, y si la contraseña no abre el extracto, te lo decimos y no se vuelve a intentar
  sola.
- Las integraciones de correo cumplen la política de **Limited Use** de Google: los datos no se usan para
  publicidad ni se transfieren para fines distintos de prestar esta función. El detalle está en
  «Datos de tu cuenta de Google (Gmail)».
- **TRM (tasa de cambio):** para convertir a pesos lo que debes o compraste en dólares, el
  computador y el celular consultan la TRM oficial en el portal público de datos del gobierno de
  Colombia (datos.gov.co). Cada uno la pide **una vez al día**, al abrir la app o al volver a ella,
  y también cuando una compra en dólares necesita la tasa de su fecha. Solo se envía la **fecha**:
  ni montos, ni comercios, ni tus cuentas. Si no puede consultar la tasa oficial de la fecha de una
  compra del celular, la compra espera en la bandeja hasta que pueda.
- **Archivo público de configuración:** el computador y el celular bajan de GitHub un archivo
  público con los interruptores de las funciones nuevas (Presu las enciende o apaga sin publicar
  una versión). El mismo archivo trae los precios, si el cobro está activo y la lista de
  remitentes de los bancos. La descarga no lleva ningún dato tuyo; como en cualquier descarga,
  GitHub ve la dirección de internet desde donde se hace.
- **Versión mínima del celular:** al abrir, y como mucho una vez por hora, el celular lee un archivo
  público en GitHub (el mismo que el computador consulta para los precios) que dice cuál es la
  versión más vieja que todavía puede sincronizar. La petición **no lleva nada tuyo**; GitHub ve
  lo que ve cualquier página web, como tu dirección IP. Si tu versión quedó por debajo, el celular
  deja de sincronizar y te pide actualizar, y lo que tienes en él se queda donde está.
- **Tasa de usura:** para decirte si una deuda cobra por encima del máximo legal, el computador
  (al abrir y cada 12 horas) y el celular (al abrir «Tu deuda») le piden a nuestro servidor la tasa
  de usura que certifica la Superintendencia Financiera. La petición **no lleva nada tuyo**: ni tu
  identificador, ni tus deudas, ni sus tasas. La comparación se hace en tu aparato.
- **Actualizaciones de la app del celular:** al abrir, el celular le pregunta a **Expo** (el
  servicio con el que se construye la app, EAS Update) si hay una versión nueva de su código; si la
  hay, la baja y la usa la próxima vez que abras Presu, sin pasar por la tienda. La petición lleva
  la plataforma (iPhone o Android), la versión de la app y un identificador aleatorio que se crea
  para esa instalación: **ni tu cuenta, ni tus datos financieros**. Expo la procesa según su propia
  política de privacidad.

## Datos de tu cuenta de Google (Gmail)

Esta sección junta en un solo lugar lo que Presu hace con los datos que recibe de Google cuando
conectas Gmail en el escritorio. El detalle de cada función está en las secciones que se citan.

- **Qué permiso pedimos.** Uno solo: `gmail.readonly`, leer tus correos. Con él Presu **no puede**
  enviar, borrar, mover ni marcar correos, y no pedimos acceso a tus contactos, tu calendario ni tu
  Drive.
- **Qué correos lee.** Presu no recorre tu buzón: le pide a Gmail solo los correos que coinciden con
  búsquedas concretas, por remitente, por asunto o por etiqueta. Son los mensajes y extractos de los bancos
  que Presu reconoce, los correos de **pagos aprobados de Wompi** (la pasarela de pagos: dicen el comercio,
  el monto y los últimos cuatro de la tarjeta), el extracto de tu crédito hipotecario, los correos a los
  que tú les pongas la etiqueta **«Presu»**, el correo de Presu con tu código de acceso (de hola@presu.io)
  y, para encontrar un banco que todavía no conoce, los correos con ciertas palabras en el asunto (ver el
  punto siguiente). El resto de tu correspondencia no se descarga.
- **Cómo encuentra un banco que todavía no conoce.** Al conectar tu correo, y después una vez por semana,
  Presu también busca en los últimos 90 días los correos cuyo asunto dice «extracto», «estado de cuenta»,
  «compra» o «transacción», de cualquier remitente. De esos correos baja solo unas cabeceras: quién lo
  manda, el asunto, la fecha, a quién va y la cabecera de autenticación que escribe tu proveedor de
  correo (`Authentication-Results`, que dice si el correo trae la firma del dominio que lo manda).
  - Si el remitente es de un dominio de banco que Presu ya verificó y el correo trae la firma de ese
    dominio, Presu lo lee como los de los bancos que reconoce, sin preguntarte.
  - Si no, te pregunta en el Inicio, con el remitente y un asunto a la vista, si es de tu banco. Hasta
    que digas «Sí, léelos», Presu no importa nada de esos correos. Si dices «No es un banco», no te
    vuelve a preguntar por esa dirección.
  - El asunto que te muestra se guarda solo en tu equipo y no viaja por la sincronización.
  - Un remitente que Presu encontró solo por el asunto no pasa hoy por la revisión de remitentes nuevos
    con IA antes de tu «Sí, léelos»: ni su dirección, ni sus asuntos, ni el comienzo de sus correos salen
    de tu equipo para pedir un veredicto. Presu tampoco abre esos correos para verlo. Mientras sea así,
    Presu solo te pregunta por los que vienen de un buzón de avisos (como «alertas@» o «notificaciones@»)
    de un dominio que parece de una entidad financiera (con palabras como «banco», «financiera» o
    «cooperativa»).
  - Desde la próxima versión del escritorio y del celular, y cuando Presu active ese paso para todos (un
    interruptor que Presu enciende sin publicar otra versión), esos remitentes también pasan por la
    revisión con IA si la tienes encendida: de cada uno que venga de un buzón de avisos sale lo mismo que
    de los demás remitentes nuevos, y la IA dice además si es un banco. Nunca salen los de una lista
    cerrada de comercios y plataformas grandes: Amazon, Mercado Libre, Rappi, Falabella, Éxito, Alkosto,
    Avianca, LATAM, Uber, DiDi, Netflix, Spotify, Apple, Google, Microsoft, Temu, Shein y AliExpress. Lo
    explica «Revisión de remitentes nuevos con IA (TypeSafe)».
  - Si tienes encendida la revisión de remitentes nuevos con IA (viene encendida), para cada remitente
    que Presu encontró por su nombre o por su dominio, y que todavía no conoce, Presu baja también el
    comienzo de hasta 2 de sus correos y manda hasta 5 asuntos y esos comienzos, con tus datos tapados,
    para el veredicto. Lo explica «Revisión de remitentes nuevos con IA (TypeSafe)».
- **Para qué.** Solo para convertir esos correos en tus movimientos y tus extractos dentro de Presu, y
  para leer tu código de acceso sin que lo copies. No los usamos para nada más.
- **Dónde se procesan.** En tu equipo. Lo único que sale es esto, cada cosa con su interruptor:
  - **Presu IA:** solo si enciendes «Usar IA en la nube», que viene apagada. El **texto enmascarado** del
    cuerpo de un mensaje del banco, o de las páginas de un extracto adjunto, que ningún lector de Presu
    entiende, va a Presu IA para leerlo, y la descripción enmascarada de un movimiento, para sugerir su
    categoría. Pasa por nuestro servidor, salvo con tu propia API key, y se descarta al responder (ver
    «Presu IA»).
  - **Revisión de remitentes nuevos con IA:** viene encendida y la apagas en **Ajustes » Correo y
    extractos**. De cada remitente nuevo que Presu encontró por su dominio o por el nombre de un banco (y,
    cuando Presu active ese paso, por el asunto; ver «Qué correos lee»), y que todavía no conoce, salen hasta 5 asuntos y el comienzo de hasta 2 de sus correos, con tus datos
    tapados, para que TypeSafe diga si te manda movimientos. Pasan por nuestro servidor, y Presu no los
    guarda (ver «Revisión de remitentes nuevos con IA (TypeSafe)»).
  - **Señales para mejorar la lectura:** vienen encendidas y las apagas en **Ajustes » Privacidad**. De un
    aviso del banco que Presu no logra leer sale su forma, sin el texto, las cifras ni los nombres; de un
    remitente nuevo de un banco, su dirección y lo que contestaste (ver «Diagnóstico y reporte de
    errores»).
  - **Sincronización:** si la activas, el movimiento viaja a tus otros aparatos **cifrado de extremo
    a extremo**, con el asunto y el remitente del correo, nunca el cuerpo (ver «Sincronización
    entre tus dispositivos»).
  - **Gmail automático alojado:** todavía no está activo; cuando lo esté, funcionará como se explica
    en «Integraciones opcionales».
- **Qué se guarda y cuánto tiempo.** En tu equipo quedan:
  - Los **movimientos**, con el identificador del correo, para no importarlo dos veces.
  - Una **copia cifrada del original** (el PDF adjunto o el texto del mensaje), que se borra en el plazo
    que elijas, de 1 a 365 días (ver «Originales locales y retención»).
  - El **permiso de Google**, cifrado con el llavero del sistema (el Llavero en Mac, la protección de datos de
    Windows en Windows).
- **Con quién se comparte.** Los datos que recibimos de Google:
  - **No se venden.**
  - **No se usan para publicidad** ni para mostrarte anuncios.
  - **No se usan para decidir créditos o préstamos**, ni para evaluar tu capacidad de pago.
  - **No se usan para entrenar modelos de inteligencia artificial**, ni propios ni generales. Lo que
    Presu sí guarda de un aviso de tu banco que leyó Presu IA es una regla para leer sin IA los avisos
    siguientes con la misma forma: la palabra que dice la operación (como «compraste»), de qué lado de
    ella va el monto, si es un cargo o un abono, si es de una tarjeta o de una cuenta y si el aviso trae
    los últimos cuatro dígitos, nunca cuáles. Esa regla no es un modelo de IA, no lleva cifras, fechas,
    comercios ni nombres, y se guarda solo en tu equipo: no viaja por la sincronización.
  - Se transfieren solo a los proveedores de Presu IA cuando tú la enciendes, enmascarados y para
    leer el movimiento (ver «Presu IA»); a TypeSafe, tapados, los asuntos y comienzos de la revisión de
    remitentes nuevos mientras esté encendida (ver «Revisión de remitentes nuevos con IA (TypeSafe)»); o
    cuando la ley lo exija.
- **Quién los ve.** Nadie del equipo de Presu lee tus correos. Lo que llega por Gmail tampoco se
  vuelve una muestra para arreglar lectores: esas salen solo de un PDF que elegiste en tu computador
  (ver «Diagnóstico y reporte de errores»). Las únicas excepciones son las que permite la política
  de Google: que haga falta para investigar un abuso o un problema de seguridad, o que la ley lo
  exija.
- **Cómo retiras el acceso.** En **Ajustes » Correo y extractos**, desconectando tu Gmail: Presu revoca el
  permiso ante Google y lo borra de tu equipo. También puedes retirarlo desde
  [los permisos de tu cuenta de Google](https://myaccount.google.com/permissions). Para borrar lo
  que ya se importó, ve a **Ajustes » Tus datos » Borrar**.
- **En el celular** Presu no usa este permiso: entra a tu correo con una contraseña de aplicación
  que creas tú (ver «Tus correos leídos en el celular»).

**Uso limitado (Limited Use).** El uso que Presu hace de la información que recibe de las API de
Google, y su transferencia a cualquier otra aplicación, cumple la
[Política de datos de usuario de los servicios de API de Google](https://developers.google.com/terms/api-services-user-data-policy),
incluidos los requisitos de uso limitado.

> Presu's use and transfer to any other app of information received from Google APIs will adhere
> to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
> including the Limited Use requirements.

## Presu IA (categorización y lectura en la nube)

Presu IA está incluida en **todos los planes**: el gratis con un límite mensual de uso y los de
pago con uno mayor. **En el escritorio viene apagada**: no sale nada a la nube hasta que
enciendas **«Usar IA en la nube»** (en **Ajustes » Privacidad** o en **Ajustes » Presu IA**);
mientras tanto, categoriza el **modelo local** que corre en tu equipo. En **Ajustes » Presu IA**
eliges también quién hace el trabajo: Presu IA, **tu propia clave** de OpenAI/OpenRouter, o
solo el modelo local. **En el celular** hay tres interruptores, en **Tu cuenta » Qué sale de este
celular**; cuando esta versión llegue a tu celular, pasan a **Tu cuenta » Presu IA**, junto a **«Toda la IA»**, que con un
toque enciende estos tres y «Revisar remitentes nuevos con IA», o apaga toda la IA de ese celular: **«Leer fotos con Presu IA»** lee la foto de un recibo cuando tú la tomas (ver abajo) y
viene encendido; **«Leer correos con Presu IA»** lee los correos de tu banco que el celular no
entiende por sí solo (ver abajo) y **viene apagado**; **«Leer mensajes del banco con Presu IA»** lee los SMS y
las notificaciones de tu banco que el celular no entiende por sí solo (ver abajo) y **viene apagado**. Cuando está encendida en el escritorio:

- **Al sugerir categorías** se envía el **texto enmascarado** del movimiento (con cédula y
  números de cuenta ocultos). **Al leer un extracto** en PDF se envía el **texto
  enmascarado** de sus páginas (cédula, números de cuenta, números de celular, direcciones de
  correo y el nombre del titular cuando Presu lo encuentra o ya lo aprendió; ver el punto siguiente).
- **Al leer un correo de tu banco** se envía el **texto enmascarado** de su cuerpo, con el
  mismo tratamiento que el extracto: se tapan la cédula, los números largos de cuenta o
  tarjeta, los números de celular, los sufijos del tipo «terminada en 3496», las direcciones de
  correo y el nombre del titular que Presu ya haya aprendido o que lea como nombre visible de tu
  buzón. **Los montos se conservan a propósito**: sin ellos no se puede leer el movimiento.
  Se envía únicamente el cuerpo del correo que Presu identificó como notificación bancaria, y
  solo con ese fin. Para evitarlo, apaga **«Usar IA en la nube»** (está en **Ajustes »
  Privacidad** y también en **Ajustes » Presu IA**) o elige un **modelo local** en **Ajustes »
  Presu IA**: con cualquiera de los dos, el cuerpo del correo no sale de tu equipo.
- **En el celular, al leer un correo de tu banco** —solo si encendiste **«Leer correos con Presu
  IA»**, que viene apagado— se envía el **texto enmascarado** del cuerpo de los mensajes que ni el
  lector de tu banco ni el lector genérico entienden; lo que el celular lee por sí solo no sale.
  Se tapa lo mismo que en el escritorio (cédula, números largos de cuenta o tarjeta, números de
  celular, los sufijos del tipo «terminada en 3496» y las direcciones de correo), y los últimos
  cuatro dígitos se leen en el aparato y no se envían. El celular tapa también el nombre del
  titular que aprendió al leer con Presu IA un PDF tuyo (ver «El nombre del titular», abajo); si
  todavía no lo conoce, puede ir sin tapar. Tapa también el nombre que escribiste en **«Tu cuenta»**, si tiene al menos dos palabras de tres letras o más, cuando el correo lo escribe igual. Se envía con el **id aleatorio del celular**,
  gasta lecturas de Presu IA del mes de ese aparato, y cada correo se pregunta **una sola vez**:
  el celular guarda, solo en el aparato, una huella del correo (no su contenido) para no volver a
  enviarlo. Apagar el interruptor detiene los envíos.
- **En el celular, al leer un mensaje de tu banco** (un SMS o la notificación de una app de banco):
  solo si encendiste **«Leer mensajes del banco con Presu IA»**, que viene apagado, o si tocas **«Leer con Presu
  IA»** en ese mensaje y lo confirmas. Se envían el **título y el cuerpo enmascarados** de los mensajes
  que el celular no entiende por sí solo; lo que el celular lee por sí solo no sale. Se tapa lo mismo
  que en un correo, y los últimos cuatro dígitos se leen en el aparato y no se envían. El nombre del
  titular se tapa si el celular ya lo aprendió; si todavía no lo conoce, puede ir sin tapar. Se tapa también el nombre que escribiste en **«Tu cuenta»**, si tiene al menos dos palabras de tres letras o más,
  cuando el mensaje lo escribe igual. Se envía con el **id aleatorio del
  celular**, gasta lecturas de Presu IA del mes de ese aparato, y cada mensaje se pregunta **una sola
  vez**. Con **«Leer mensajes del banco con Presu IA»** encendido, lo que lee **entra solo** como un
  movimiento **por revisar**, por el mismo camino que un mensaje que el celular entiende (si el
  mensaje no dice de qué cuenta es, espera en «Revisar» para que la elijas), y su detalle dice que lo
  leyó Presu IA; puedes corregir la cifra ahí. Si Presu IA contesta que el mensaje no es un
  movimiento, sale de «Revisar» a la lista «Presu IA dijo que no eran movimientos», desde donde lo
  devuelves o lo descartas con un toque; si su respuesta no se pudo usar, el mensaje sigue en
  «Revisar». Lo que lees con el botón «Leer con Presu IA», con el interruptor apagado, **no entra
  solo**: espera en la tarjeta hasta que lo confirmes. Los pagos de Apple Pay y de Google Wallet no
  se envían. Apagar el interruptor detiene los envíos de fondo.
- **Tres límites del enmascarado, dichos con precisión.** Un número de cuenta **de 10 dígitos**
  que aparezca suelto —sin un rótulo como «Cuenta de ahorros» o «Número de cuenta» y sin
  guiones— puede pasar sin taparse, porque así no se distingue de un monto (sin rótulo, la
  regla cubre los de 11 o más). Y el nombre del titular solo se
  tapa si Presu **lo conoce**: lo encuentra en el encabezado del extracto o en el nombre visible
  de tu buzón, o lo aprendió al leer con Presu IA un extracto tuyo; en el celular, también si lo escribiste en
  **«Tu cuenta»** (ver «Tu nombre en «Tu cuenta»», abajo). Si no lo encuentra, puede ir sin tapar.
  Estamos trabajando en las dos cosas. Una cédula escrita sola, sin
  ningún rótulo delante (ni «CC», «Cédula», «Identificación» ni «Documento»), puede pasar sin
  taparse, porque así no se distingue de un monto escrito sin puntos. Lo mismo puede pasar con
  algunas formas poco comunes de escribirla con rótulo que se confunden con un monto, como
  «CC - 52.345.678».
- **Nuestro servidor, en el medio.** Lo que tu aparato manda a Presu IA llega primero a un servidor de
  Presu (en Cloudflare) tal como salió de tu aparato: con lo que tu aparato tapó y sin la segunda revisión
  que sigue. Cuando es un extracto, un correo o un mensaje del banco que ningún lector de Presu entendió,
  ese servidor lo revisa otra vez antes de mandarlo al proveedor: vuelve a tapar los correos
  electrónicos, los números de celular, un nombre que va solo en su renglón y un número de 8 a 10
  dígitos que no puede ser un monto. El servicio alojado hace la misma revisión con el texto de un
  extracto que no entiende. Esa segunda revisión no lo tapa todo: un correo o un mensaje del banco llega
  en un solo renglón, con su monto, y ahí solo tapa los correos electrónicos y los celulares; los tres
  límites de arriba siguen valiendo. Un correo que manda una versión de la app anterior a esta revisión
  llega al proveedor sin ella. Si usas **tu propia API key**, el texto va directo a ese proveedor,
  sin pasar por nuestro servidor ni por esta revisión.
- En todos los casos: **no guardamos ese texto**; se usa para responder y se descarta.
- **El nombre del titular** impreso en el extracto no sigue un patrón que se pueda detectar,
  así que no hay forma de ocultarlo a ciegas. Presu lo **busca en el encabezado del mismo
  extracto** (después de «Señor(a):», «Sr.», «Titular:», «Nombre:» o «Cliente:», o en el renglón
  de arriba de tu dirección; no después de un saludo como «Hola» o «Estimado») y
  en el **nombre visible de tu buzón** de correo, y lo tapa en cualquier orden de sus palabras.
  También lo **aprende** cuando lee un extracto con Presu IA (solo en esas lecturas), y desde ahí
  lo tapa en lo que sigue: otros extractos, correos y mensajes. Hay un límite: si tu equipo no lo
  encuentra en el encabezado, el servidor de Presu lo tapa antes de que llegue a Presu IA, así que
  Presu IA no lo ve y Presu no lo aprende de esa lectura; en los correos y mensajes que siguen puede
  ir sin tapar. Si no lo encuentra en ninguno de esos lugares, puede ir sin
  tapar. Ese nombre aprendido se guarda **solo en el aparato** donde se aprendió y no viaja a tus
  otros dispositivos; en el celular se borra con «Borrar los datos de este celular».
- **Tu nombre en «Tu cuenta»** es otro: lo escribes tú, en el celular, y no lo aprende Presu. Si
  sincronizas, llega cifrado a tus otros aparatos (ver «Sincronización entre tus dispositivos»); nuestro
  servidor no lo puede leer. En el celular, si tiene al menos dos palabras de tres letras o más, se tapa
  antes de enviar a Presu IA un correo, un mensaje del banco o un PDF, cuando el texto lo escribe igual.
  Si el banco agrega otros nombres o apellidos, esos pueden ir sin tapar. Un nombre de una sola palabra no
  se tapa: taparlo taparía también un comercio con ese nombre. Escribirlo no hace que el celular envíe a
  Presu IA nada que antes no enviaba: un aviso que esperaba a que el celular aprendiera el nombre del
  titular de un extracto tuyo sigue esperando. El servicio alojado lee en nuestro servidor, que no
  conoce este nombre: ahí tu nombre puede ir sin tapar, como hoy.
- **Tu foto en «Tu cuenta»** la eliges tú, en el celular, de tu galería. El celular hace una miniatura y
  guarda solo esa; la foto original no se guarda, y las copias que el selector del sistema deja al
  recortarla se borran al terminar. Si sincronizas, la miniatura llega cifrada a tus otros aparatos (ver
  «Sincronización entre tus dispositivos»); nuestro servidor no la puede ver. No va a Presu IA, no sale en
  el registro para soporte ni va a Familia: las personas de tu hogar no ven tu foto.
- **Imágenes que tú eliges** —foto de recibo y pantallazos elegidos o compartidos desde otra app en el celular,
  capturas de pantalla en el escritorio—: esa imagen se envía **sin enmascarar** a Presu IA con el único fin de leer el
  monto, el comercio, la fecha, el sentido del movimiento y la cuenta visible. Una imagen no se puede enmascarar a ciegas, así que se envía
  **solo** cuando tú disparas la captura, eliges el archivo o lo compartes a Presu, viaja con el **id aleatorio de
  dispositivo** (no tu nombre ni tu correo) y **no se guarda**: se usa para responder y se
  descarta.
- **Páginas escaneadas de un extracto:** si activas por separado **«Leer páginas escaneadas
  con OCR remoto»**, Presu envía como imagen únicamente las páginas del PDF que no tienen una
  capa de texto legible. Esas páginas pueden mostrar tu nombre, cuenta, saldos y movimientos y
  no se pueden enmascarar antes de leerlas. Se procesan de una en una; Presu no conserva una
  copia en su backend y el proveedor configurado las trata según su propia política. Las páginas
  que ya tienen texto permanecen en tu equipo. Apagar ese permiso impide nuevos envíos de
  imágenes aunque siga activa la lectura de texto con IA.
- **Extractos que el servicio alojado no entiende (apagado por defecto):** si enciendes «Presu IA
  para los extractos que no entiendo» en Correo y extractos (o en Presu IA, cuando esta versión llegue a tu celular), y un extracto que llegó por tu correo
  o que subiste no coincide con ningún lector, el servicio alojado envía su texto a Presu IA para
  leerlo. Antes tapa las cédulas, los números de cuenta y las direcciones de correo, y el nombre
  del titular que encuentra en el encabezado del mismo extracto; si no lo encuentra ahí, puede ir
  sin tapar. Los extractos escaneados no se envían. Presu no guarda ese texto:
  se usa para leer el extracto y se descarta, y el resultado vuelve cifrado para tu dispositivo,
  igual que cualquier otro extracto. No cuenta como un extracto más del mes. Puedes apagarlo cuando
  quieras.
  **Tu «no» se anota.** Cada vez que apagas Presu IA en el escritorio, o «Leer correos con Presu IA»,
  «Leer mensajes del banco con Presu IA», esta opción o «Toda la IA» en el celular, tu dispositivo anota un «no» al
  permiso «Leer lo que Presu no conoce» y se lo avisa al servicio alojado. Apagar «Toda la IA» anota un solo «no»,
  aunque apague varias funciones a la vez. Para eso el servicio guarda tu
  decisión (sí, no o «ahora no»), la versión de la política, el id aleatorio del dispositivo que la
  tomó, la fecha, y los identificadores al azar de las otras decisiones tuyas que esa reemplaza
  (para saber cuál es la vigente sin mirar relojes). Nunca guarda contenido de un extracto, y todo se
  borra con tu cuenta. Si el escritorio todavía no está conectado al servicio alojado, el «no» espera
  en el equipo y se avisa cuando se conecte. Volver a encender un interruptor no borra ese «no»: el
  permiso nuevo se da solo con su propia pregunta. Hoy ese «no» solo se anota: lo que ya tienes
  encendido sigue funcionando igual.
  Cuando Presu active «Leer lo que Presu no conoce», un «no» tuyo en cualquier dispositivo bloqueará
  esta lectura con IA también aquí.
  En tu dispositivo, Presu también anota a qué remitentes de correo, números de SMS, apps o formas de
  aviso (la forma, sin montos ni nombres) ya les mandó algo a Presu IA, para que lo que hoy lees siga
  leyéndose cuando cambie el permiso. Esa lista no sale de tu dispositivo, y un «no» la vacía.
- Para controlar costos y abuso llevamos **contadores por dispositivo** identificados por un
  **id aleatorio** (no por tu nombre ni tu correo). De esos contadores derivamos **totales
  agregados** —cuántos equipos usaron la IA en el mes y cuántos llegaron al límite— para saber
  si los límites de cada plan están bien puestos. Esos totales son números sueltos: no llevan
  id de dispositivo ni ningún dato tuyo.
- **Formatos nuevos.** Cuando Presu IA lee un formato de extracto o de aviso que Presu no conoce, el
  primer documento de cada formato no descuenta de tu límite del mes. Para cumplirlo, el servidor anota
  que ese dispositivo (por su **id aleatorio**) —o tu cuenta de Presu, si el pedido va firmado con la
  llave del dispositivo o lo lee el servicio alojado— ya usó la lectura de ese formato. La anotación
  lleva la **huella del formato** (qué rótulos tienen sus encabezados, o la forma del aviso sin cifras ni
  nombres), el banco si es uno de la lista de Presu, un **id del documento** que pone el dispositivo o el
  servicio, **siempre al azar** (no sale del archivo ni de su contenido), cuántas llamadas usó ese
  documento y la **fecha con su hora**. **No lleva el texto ni ninguna cifra del extracto.** Se borra a los
  **13 meses** y cuando borras tu cuenta. Si la primera parte de un documento no parece un extracto, el
  servidor guarda además, **por un día**, una marca con ese id del documento y el id del dispositivo o la
  cuenta (`bolsillo:no:…`), para no volver a revisarlo. Lo que se lee así no descuenta de tu límite del
  mes, pero **sí cuenta en el tope de gasto del servicio entero**, que es el freno de emergencia de Presu.
- También puedes usar **tu propia API key** (OpenAI/OpenRouter), en cuyo caso aplica la
  política de privacidad del proveedor que elijas.
- **Quién lo procesa:** Presu IA se lo pide a **Anthropic** (sus modelos Claude); si Anthropic
  no responde, el mismo pedido va por **OpenRouter**, que lo entrega a **OpenAI**. Ninguno recibe
  más de lo descrito arriba, y cada uno lo trata según su propia política.

## Revisión de remitentes nuevos con IA (TypeSafe)

**Esta revisión está activa desde la próxima versión del escritorio y del celular**: con esa versión, Presu empieza
a enviar a TypeSafe lo que describe esta sección. Las versiones anteriores no hacen esta revisión ni envían nada a
TypeSafe.

Cuando Presu encuentra en tu correo un **remitente nuevo** que parece de tu banco, necesita saber si
te manda movimientos (avisos o extractos) o solo publicidad y trámites. Para eso, **por cada remitente
nuevo**, el celular y el escritorio le piden un veredicto a un servicio de IA. Esta revisión **viene
encendida** y la apagas en el escritorio en **Ajustes » Correo y extractos » «Revisar remitentes nuevos con IA»**
y en el celular en **Tu cuenta » Correo y extractos » «Revisar remitentes nuevos con IA»** (cuando esta versión llegue a tu celular, en
**Tu cuenta » Presu IA**, donde también la enciende y la apaga «Toda la IA»). Aunque viva junto a Presu IA, no es
Presu IA: el veredicto lo da TypeSafe, y no depende de que Presu IA esté activa.

Un remitente que Presu encontró **solo por el asunto** de sus correos (ver «Qué correos lee») no pasa hoy por esta
revisión: Presu te pregunta a ti en el Inicio, y nada de ese remitente sale para pedir un veredicto.

**Desde la próxima versión, y cuando Presu active ese paso para todos** (un interruptor que Presu enciende sin
publicar otra versión), también pasa: si la revisión está encendida y el remitente viene de un buzón de avisos, sale
lo mismo que de cualquier remitente nuevo, con el banco como «desconocido» y la marca de que se encontró por el asunto.
A TypeSafe se le pregunta además si es un banco, una billetera u otra entidad financiera. Si contesta que no, Presu no
te pregunta por él, y no le cuenta a Presu esa dirección (no sale el aviso de remitente oculto de «Diagnóstico y reporte de errores»).
Si contesta que sí, la tarjeta del Inicio dice que Jev la revisó y cuánto cree que es de un banco. Nunca salen los de
la lista cerrada de comercios y plataformas grandes de «Qué correos lee».

- **Qué sale** (a un Worker de Presu): la dirección del remitente, el banco, el nombre con el que se
  muestra el remitente, hasta **5 asuntos** y hasta **2 comienzos** de sus correos recientes (cada texto de 300
  caracteres como máximo) y, si la dirección se encontró por el nombre del banco o solo por el asunto, y no por un
  dominio conocido, esa marca. Si la dirección parece de una persona y no de un sistema, se manda como «[persona]@dominio» y el nombre
  como «[nombre de una persona]»; en la práctica esas direcciones nunca llegan a ser candidatas.
- **Qué se tapa antes de salir, en tu equipo**: tu nombre (el del destinatario del correo, el del titular que Presu
  ya aprendió, en cualquier orden, el que sigue a saludos como «Hola,» y, en el celular, el que escribiste en
  «Tu cuenta» si tiene al menos dos palabras de tres letras o más), correos electrónicos, llaves, claves y códigos (los de 4 a 6 dígitos que siguen a
  «código», «clave», «OTP», «token» o «PIN»), los últimos dígitos de tarjetas y cuentas, números de documento y
  números largos. **Los montos y los comercios se conservan a propósito**: sin ellos no se distingue un aviso de
  una oferta. Como todo enmascarado, no es perfecto: un dato escrito de una forma poco común puede pasar sin
  taparse.
- **Quién lo procesa**: el Worker de Presu reenvía ese texto a **TypeSafe** (su modelo Jev,
  `jev-1.14.0`), que lo clasifica en avisos, extractos, publicidad o trámites (y, para uno encontrado
  solo por el asunto, también «no es un banco») y devuelve solo el veredicto. Lo que dicen sus páginas oficiales (leídas el 2026-11-29):
  - **Dónde**: TypeSafe opera en **Estados Unidos**. Entre sus subencargados están AWS (guarda los datos de
    las solicitudes en curso), Modal, Nebius y CoreWeave (procesan el texto sin guardarlo), Cloudflare,
    Microsoft Azure y Google Cloud. No dicen nada específico sobre Colombia; tienen un acuerdo de
    tratamiento de datos con cláusulas contractuales tipo de la UE y un informe SOC 2 Tipo II.
  - **Entrenamiento**: no entrenan ni ajustan modelos con lo que les enviamos.
  - **Telemetría, sin límite**: su contrato les permite sacar de lo que enviamos una «Telemetría» (registros
    técnicos, resúmenes hash, estadísticas, clasificaciones, métricas y aprendizajes) y usarla sin restricción
    y por tiempo indefinido.
  - **Cuánto lo conservan**: no publican un plazo de retención para lo que enviamos y dicen que pueden
    borrarlo en cualquier momento. La opción de **cero retención de datos** existe solo para clientes
    empresariales y **la cuenta de Presu no la tiene hoy**.
- Fuentes: <https://trust.typesafe.ai/subprocessors>, <https://trust.typesafe.ai/>,
  <https://typesafe.ai/legal/privacy-policy>, <https://typesafe.ai/legal/mca> (§4.1 y 4.3) y
  <https://typesafe.ai/legal/data-processing>.
- **Qué guardamos**: **Presu no guarda nada de ese texto**: ni en su base de datos, ni en caché, ni en
  registros; se usa para responder y se descarta. En tu equipo solo queda el veredicto, junto al
  remitente. Si el remitente se reporta a Presu para mejorar el catálogo, ese reporte lleva solo la
  dirección del remitente, el banco, el caso (si lo lee el lector del banco o Presu IA), el resultado (lo
  aprobaste, lo descartaste, lo viste o lo ocultó Presu), la plataforma (escritorio o celular), si se encontró
  por el nombre del banco, si lo reviviste después de ocultarlo y el veredicto (tipo, probabilidad y modelo),
  junto a un **resumen (hash) del id aleatorio de tu aparato**: nunca los asuntos ni los comienzos. Para
  controlar el costo llevamos un contador diario por ese mismo resumen del id del aparato (no tu nombre ni tu
  correo).
- **Qué hace el veredicto**: un remitente que parece publicidad o trámites se **oculta del aviso**;
  nada se borra. Los ocultos quedan en **Ajustes**, con su dirección y el motivo, y puedes **leerlos**
  cuando quieras.
- **Apagarlo**: con el interruptor apagado no sale nada nuevo y el aviso funciona solo con reglas
  fijas. Apagarlo no borra los veredictos ya guardados ni vuelve a mostrar los ocultos.

## Registro de consentimientos de finanzas abiertas

**Todavía no está disponible: no hay ninguna conexión con bancos por finanzas abiertas.**
Lo describimos acá porque el registro ya existe en nuestro servidor y queremos que sepas de
antemano qué guardaría, no después.
Al desplegar el registro, el alta de nuevos consentimientos estará desactivada hasta que se
habilite expresamente para una cohorte. La consulta, confirmación de permisos anteriores y
revocación seguirán disponibles si llegara a existir un registro previo; apagar nuevas altas
no debe impedirte retirar un permiso.

Cuando el marco de finanzas abiertas de Colombia (Decreto 0368 de 2026) entre en operación y
tú autorices que un banco nos comparta tus movimientos, guardaremos en nuestro servidor un
**registro del consentimiento**: qué autorizaste, a qué entidad, para qué finalidad, hasta
cuándo, desde qué dispositivo y en qué momento pasó cada cosa (la autorización, la
confirmación del banco, la revocación y su acuse).

Tres cosas sobre ese registro:

- **No hay ningún campo donde quepan tus datos financieros.** El registro no tiene dónde
  guardar montos, comercios, números de cuenta ni saldos: guarda el permiso —qué, a quién,
  para qué y hasta cuándo— y nada más. Hay una prueba automática en nuestro código que falla
  si alguien intenta agregarle un campo de esa clase.
  Para ser exactos: esa prueba vigila **qué campos existen**, no qué se escribe adentro de
  ellos. La finalidad y las categorías son texto, y mientras la Superintendencia Financiera
  no publique su diccionario de datos no los contrastamos contra una lista cerrada.
- **Se guarda en texto legible, y es a propósito.** El resto de lo que sincronizamos va
  cifrado de forma que ni nosotros podemos leerlo. Este registro no: la norma exige poder
  **demostrar** ante la Superintendencia Financiera, ante el banco y ante ti mismo qué
  autorizaste y cuándo, y no se demuestra lo que nadie puede leer. Es la única excepción, y
  se sostiene porque adentro no hay plata.
- **Es de solo-agregar, y está encadenado.** La base de datos misma impide modificar o
  borrar una anotación —no es una regla que dependa de que nosotros la respetemos— y cada
  anotación lleva el hash de la anterior, así que si alguien alterara una ya registrada, o
  sacara una del medio, la verificación lo detecta. Eso te protege a ti: es lo que hace que
  «yo nunca autoricé eso» se pueda resolver mirando el registro en vez de creyéndole a quien
  lo guarda.
  **Dónde está el límite, dicho de frente:** el encadenamiento **no detecta que le corten
  las últimas anotaciones**, porque una cadena más corta sigue siendo válida por dentro.
  Cerrar ese hueco exige que el último hash salga de nuestra propia base de datos, y para
  eso es el recibo que te explicamos abajo. Te lo decimos porque «registro verificado» no es
  lo mismo que «no falta nada», y preferimos que sepas dónde termina la garantía a que la
  supongas más grande.

**Tu recibo, para no depender solo de nosotros.** Cada vez que abras «Tus autorizaciones»
en la app de escritorio, y cada vez que las actualices o revoques una, te entregaremos un
**recibo firmado** de tu última anotación: cuál es, su hash y en qué momento lo firmamos. La app
comprueba la firma con una llave pública que viene fijada dentro de ella, no con una que te
mandemos junto al recibo, y te deja guardar una copia donde tú elijas, con las instrucciones
para que cualquiera la verifique sin preguntarnos. Si más adelante tu registro no coincidiera
con ese recibo —porque le falta esa anotación, o porque ella o alguna anterior cambió—, ese
recibo es la prueba. Lo que el recibo **no** cubre:

- **Solo llega hasta la anotación que nombra.** Lo que se registre después se puede cortar
  sin rastro hasta tu siguiente recibo.
- **Solo te sirve si guardas la copia fuera de Presu.** Un recibo que solo conservemos
  nosotros no prueba nada: te protege de que el custodio borre anotaciones, y el custodio
  somos nosotros.
- **Vale mientras nuestra llave de firma no se filtre.** Si se filtrara, los recibos
  firmados con ella —también los anteriores a la filtración— dejarían de valer como prueba,
  porque cualquiera podría haberlos fabricado.

**Revocar no depende del banco.** Cuando retires una autorización, la revocación queda
registrada y tiene efecto de inmediato, aunque el banco no conteste. El acuse del banco, si
llega, se anota aparte.

Puedes ejercer tus derechos de Habeas Data (Ley 1581 de 2012) sobre este registro
escribiéndonos (ver Contacto). Ten en cuenta que, por su naturaleza de registro de
cumplimiento, podemos estar obligados a conservarlo durante el plazo que fije la norma
incluso después de que revoques la autorización.

## Registro de la Beta de Pioneros

Si activas la Beta de Pioneros, **con tu autorización expresa** enviamos tu **correo** a nuestro
backend (Cloudflare) para una sola cosa: **validar que estás en la lista de inscritos** y vincular
tu licencia gratuita a este equipo. Lo hacemos por correo + código, o con "Continuar con Google/
Microsoft" (en ese caso recibimos solo tu correo verificado, nunca tu contraseña). **En este paso
no viaja ningún dato financiero**: es identidad de cuenta. (Si activas la sincronización entre
dispositivos, tus movimientos sí viajan, cifrados de extremo a extremo — ver "Sincronización entre
tus dispositivos" arriba.) Puedes ejercer tus derechos de Habeas Data (Ley 1581 de 2012)
escribiéndonos (ver Contacto).

## Tu cuenta de Presu (tu correo)

Para usar Presu te pedimos una cuenta: tu **correo**, confirmado con un código de 6 dígitos.
Te la pedimos al abrir la app, en el escritorio y en el celular, también si ya usabas Presu sin
cuenta; lo que ya tenías se queda como estaba. Sirve para que el día que cambies de computador o
de celular, o le pase algo a este, podamos reconocerte como su dueño y devolverte lo que ya
habías pagado.

- **Guardamos dos cosas:** tu **correo** y un **id de dispositivo aleatorio** (no tu nombre,
  no tu cédula), más el vínculo entre los dos. En el celular, confirmar la cuenta también
  registra la **llave pública** con la que ese celular firma sus pedidos; la llave privada
  no sale de él.
- **Si entras con tu cuenta de Microsoft**, guardamos además los identificadores que Microsoft
  le da a esa cuenta (el de tu organización o cuenta personal y el de tu usuario; no tu
  contraseña ni tu buzón), atados a tu correo. Sirven para reconocer que eres la misma persona
  la próxima vez, aunque el correo de esa cuenta cambie, y se borran con tu cuenta.
- **En «Tu cuenta» del celular** ves tu correo y desde cuándo estás en Presu. El celular se los pide a
  nuestro servidor, como mucho una vez al día, y los guarda solo en ese aparato. Tu nombre, si lo
  escribes ahí, no se guarda con tu cuenta: viaja cifrado entre tus aparatos, y nuestro servidor no lo
  puede leer (ver «Tu nombre en «Tu cuenta»», en «Presu IA»).
- **No viaja ningún dato financiero.** Ni movimientos, ni saldos, ni números de cuenta.
  Tener cuenta **no** sube tu información: solo dice a quién pertenece este equipo.
- **Se guarda solo si confirmas el correo.** Te enviamos un código de 6 dígitos y el
  registro se crea cuando lo escribes — así nadie puede dejar tu correo registrado
  por ti.
- **Hace falta internet una vez**, para confirmar el código. Después Presu funciona sin
  conexión, como siempre.
- **La cuenta no enciende la sincronización** ni te pide una frase secreta: sincronizar tus
  dispositivos sigue siendo opcional (ver "Sincronización entre tus dispositivos").
- **Tener cuenta no te da el plan Pro.** Son cosas distintas: esto es identidad, no
  suscripción.

Aplica también cuando recuperas una licencia que ya compraste. Puedes ejercer tus derechos
de Habeas Data (Ley 1581 de 2012) —incluido **pedir que borremos tu correo y el vínculo con
tus equipos**— desde la app (ver "Borrar tu cuenta") o escribiéndonos (ver Contacto).

## Borrar tu cuenta

Puedes borrar tu cuenta **desde la app**, sin escribirnos: en el celular, Tu cuenta » Borrar datos
o cuenta » Borrar mi cuenta de Presu; en el escritorio, Ajustes » Cuenta y plan » Borrar
mi cuenta de Presu. Es distinto de "Borrar los datos de este celular" y de "Dejar Presu como
nuevo" (en el escritorio), que solo vacían ese aparato.

- **Lo confirmas con un código de 6 dígitos** que enviamos **al correo de la cuenta** —
  nunca a otro que se escriba en el momento. Así nadie borra tu cuenta con tu teléfono o tu
  computador en la mano.
- **Se borra todo lo que guardamos de ti en nuestro servidor**: tu correo y el vínculo con
  tus equipos, la configuración cifrada de la sincronización y el registro cifrado de
  cambios, tu uso, tus permisos y conexiones de importación alojada, y **los archivos** de
  esa importación (los PDF y correos que hayamos procesado). Si algún archivo no se puede
  borrar en ese momento, queda en una cola y se borra en el siguiente barrido.
- **No se puede deshacer.** Lo que tengas en tus dispositivos se queda ahí; lo que estaba
  solo en el servidor no se recupera.
- **Si lo haces desde el escritorio**, en ese equipo además se apaga la sincronización y se
  quita la licencia Pro: el equipo queda en el plan gratis, porque la licencia ya no existe
  en nuestro servidor. Tus movimientos se quedan en el equipo.
- **Lo que sí conservamos, y por qué:** el **registro de autorizaciones** de finanzas
  abiertas — qué permitiste, cuándo y cuándo lo retiraste. Ese registro es en sí mismo una
  obligación de la Ley 1581 (tenemos que poder demostrar que hubo autorización), **no
  contiene datos financieros** —ni montos, ni movimientos, ni números de cuenta— y al
  borrar la cuenta se le anota que retiraste todas tus autorizaciones.
- **Familia:** se borra lo que publicaste en cualquier espacio, tus membresías, tus llaves y tus
  invitaciones. Si eras dueño de un espacio con otros miembros, el espacio queda en pausa: los
  demás conservan lo que ya bajaron y pueden salir cuando quieran.
- **Si tienes un plan familiar con personas que ya lo activaron**, el borrado se detiene y
  te lo decimos: de esa cuenta cuelga el acceso de otras personas. Sácalas del plan y
  vuelve a intentarlo.

## Licencias y pagos

Si compras el plan Pro:

- Guardamos en nuestro backend (Cloudflare) los **datos mínimos de tu cuenta y suscripción**:
  tu **correo**, un **id de dispositivo** aleatorio, y el **estado** de tu licencia/suscripción
  (plan, vigencia, pagos). Sirve para emitir, renovar y restaurar tu licencia.
- El **pago lo procesa Wompi** (pasarela colombiana). Los datos de tu tarjeta o medio de pago
  los maneja Wompi bajo sus estándares de seguridad (PCI); **Presu no ve ni almacena el número
  completo de tu tarjeta**. Aplica la política de privacidad de Wompi.
- Tu **licencia** es una clave firmada que se verifica sin conexión en tu equipo.
- **Señal de uso (mínima):** al abrir la app, esta ya consulta tu licencia/actualizaciones; en esa misma llamada registramos un **id de dispositivo aleatorio**, **la fecha** y **si es una versión de prueba** (esto último, para no contar nuestras propias pruebas como personas). Sirve para saber cuándo se usó Presu, entender el uso y poder avisarte/mejorar. **No** incluye datos financieros ni personales.

## Diagnóstico y reporte de errores

En el escritorio, el reporte de errores es **manual**. El diagnóstico usa una lista cerrada de estados y métricas técnicas: no incluye
páginas, texto de movimientos, montos, nombres de archivo, metadatos del extracto ni logs de la aplicación. El log para
soporte se exporta por separado y tú decides si compartir cualquiera de los dos archivos. En el celular, los fallos de la
app salen solos con «Contarnos en qué paso vas» encendido (ver «Fallos de la app en el celular», más abajo).

**Señales para mejorar la lectura de formatos.** En el escritorio, los interruptores están en
**Ajustes » Privacidad**, y puedes revocar cada permiso por separado. El celular manda la salud de
parseo de tus extractos y las direcciones nuevas de un banco (ver «Remitentes nuevos de un banco»), solo con
**«Contarnos en qué paso vas»** encendido, y no manda muestras de formatos. Sus interruptores están en **Tu cuenta » Qué sale de este
celular** (**«Contarnos en qué paso vas»** y **«Leer correos con Presu IA»**) y en **Tu cuenta » Correo
y extractos** (la importación automática de cada correo y **«Presu IA para los extractos que no
entiendo»**). Cuando esta versión llegue a tu celular, **«Leer correos con Presu IA»** y **«Presu IA para los extractos que
no entiendo»** pasan a **Tu cuenta » Presu IA**; los otros se quedan donde están.
No todos empiezan igual, y la diferencia es a propósito:

- **Las señales anónimas vienen encendidas** y puedes apagarlas cuando quieras: la **salud
  de parseo**, los **hitos de uso** y la **lista de bancos que elegiste**. Ninguna lleva
  montos, descripciones, comercios ni números de cuenta — solo el hecho, la fecha y de qué
  banco o lector hablamos. La de bancos es distinta en un punto: no tiene interruptor en
  Ajustes, porque solo sale desde el paso de los bancos de la configuración inicial, en el
  escritorio y en el celular, y se apaga desmarcando su casilla en ese paso (ver abajo).
- **Lo que lleva contenido de tus extractos está apagado hasta que tú lo actives**: las
  **muestras de formatos**, el **procesamiento alojado** de un PDF o correo, y la **lectura
  con IA**. Esos sí mandan fragmentos de tus documentos, así que no se encienden solos.
  Quedan asociados a la versión de política que aceptaste y, si esa versión cambia, te los
  volvemos a preguntar.

El detalle de cada uno:

- **Salud de parseo (seudónima):** al leer un extracto o correo bancario, Presu envía metadatos
  del resultado — versión del lector (si lo leyó Presu IA, cuál de sus modelos contestó, de una
  lista corta de nombres), si funcionó, cuántos movimientos leyó y si las cuentas del
  extracto cuadraron (sí, no o no se pudo comprobar; ninguna cifra), más **una** de
  estas dos para saber de qué banco hablamos: el nombre del banco, o **la dirección de correo
  del remitente** cuando Presu IA leyó el correo y esa dirección se puede publicar: así
  podemos publicarla para que Presu la lea en todos los equipos. Si esa dirección es de un
  correo personal —Gmail, Outlook y similares— o es una de tus propias cuentas conectadas, **no
  viaja**: se manda solo la etiqueta «dominio personal». **Nunca** montos, descripciones,
  comercios ni números de cuenta. De los mensajes que lee el lector propio de un banco, en vez de
  un mensaje por correo sale **uno por banco al terminar cada sincronización** (o unos pocos si son
  muchos mensajes), con dos números:
  cuántos mensajes con plata leyó y cuántos no (cada mensaje se cuenta una sola vez). Nos avisa
  cuando un banco cambia su formato, y cuáles todavía no sabemos leer, para arreglarlo rápido.
  De los mensajes del banco que el lector propio de Presu no logra leer sale **la forma** del
  mensaje. Son los que llegan al celular (SMS, notificaciones de apps de bancos y Wallet) y los
  avisos que llegan por correo, en el escritorio y en el celular. Sale también cuando Presu IA leyó
  el mensaje. De los que llegan al celular sale una sola vez por cada forma y por cada cosa que pasó
  con ella (hasta cuatro veces la misma forma, aunque venga de bancos distintos). De los avisos de correo sale una sola vez por cada
  forma y por quién lo leyó (hasta dos veces la misma forma por banco: una si lo leyó Presu IA y otra si nadie).
  En la forma quedan las palabras que dicen la operación y la moneda (como «compraste», «pago» o «COP») los nombres de
  los bancos y palabras fijas de las plantillas de los bancos (como «estimado», «visa» o «referencia»); todo lo demás se cambia por una etiqueta (monto, número, fecha, hora o palabra).
  En un aviso de correo que leyó Presu IA, la forma marca además cuál pedazo era el comercio, el monto, la fecha y los
  últimos dígitos de la tarjeta, con una etiqueta para cada uno, **nunca** su valor. Y la forma de un aviso de correo
  se arma alrededor del movimiento, no desde el principio del mensaje.
  **Nunca** el texto del mensaje, cifras, fechas ni nombres de comercios o personas. Va con el canal
  (SMS, app, Wallet o correo), la app que lo entregó (un aviso de correo no lleva app), por qué no
  se leyó, si Presu IA lo leyó y, si Presu lo reconoce, el banco, como el identificador del banco en
  la lista de bancos de Presu (por ejemplo, `bogota`), nunca su nombre. De un aviso de correo va
  también la dirección del banco que lo mandó (por ejemplo, `alertas@banco.com.co`), solo cuando Presu
  sabe que es de un banco: la publicó Presu o la aprobaste tú. **Nunca** una dirección que escribiste a
  mano, ni la de una persona, ni un correo personal (Gmail, Outlook y similares).
  De los que llegan al celular va además qué pasó después (si lo guardaste). Así sabemos qué formas
  de mensaje nos falta aprender a leer. Nuestro servidor guarda el día (sin la hora) de la primera
  vez que vio cada forma, con el banco si lo hay: esa fila no lleva el identificador de tu equipo ni
  nada tuyo. Guarda también, hasta **13 meses**, cada forma con el banco, la dirección del banco, el
  canal, si lo leyó Presu IA, el mes y cuántas veces llegó: tampoco lleva el identificador de tu equipo ni nada tuyo.
  - **Cómo salió la lectura de un extracto:** de cada cuenta del extracto sale, además, si sus
    cifras en pesos y en dólares cuadraron con lo que imprimió el banco (sí, no o no se pudo
    comprobar), cuántos movimientos en dólares leyó y cuántos quedaron en duda. Son conteos: **ninguna**
    cifra ni texto del extracto. Sale una vez por cada cuenta del extracto.
  - **El resultado de tu primera importación:** una sola vez, cuando termina, de cada banco que Presu todavía
    no lee (uno de nuestra lista, o «otro»; **nunca** un nombre que escribiste) sale, en tramos (0, 1 a 9, 10 a
    49, 50 o más), cuántos movimientos de los últimos 30 días entraron a tu mes y cuántos esperan: los de una
    cuenta que todavía no confirmaste, o una lectura en duda que espera tu respuesta en «Revisar»; en tramos,
    cuántos de esos 30 días cubren; si su extracto cuadró (sí, no, no se pudo comprobar o no hubo extracto); y qué
    versión de la pantalla de conexión le tocó. **Ninguna** cifra, comercio ni número de cuenta. Sale con su
    propio hito de uso, una sola vez, y se guarda con tu id de dispositivo 13 meses, o menos si borras tu cuenta. En el
    escritorio se apaga con «Avisarnos si un extracto no se lee»; en el celular, con «Contarnos en qué paso
    vas». Nos dice cuántas personas llegan con un banco que no sabemos leer y qué ven el primer día.
  - **Desde el celular:** el celular manda la misma salud de parseo de los extractos que lees en él:
    el banco, el lector, cuántos movimientos leyó, si funcionó y lo de la viñeta anterior. Sale una
    vez por extracto, la primera vez que se guarda, y se apaga con **«Contarnos en qué paso vas»**.
  - **Remitentes nuevos de un banco (escritorio y celular):** cuando Presu encuentra en tu
    correo una dirección nueva de un banco, te pregunta si quieres que la lea. Si es de un
    banco que Presu ya lee (caso A), la lee el lector de Presu; si es de uno que todavía no lee
    (caso B), la lee Presu IA, solo si la tienes activa.
    - **Qué viaja:** esa **dirección**, el banco, el caso y tu respuesta: «aprobado» si elegiste
      leerlos, «descartado» si dijiste que no. En el caso B, cuando Presu ve por primera vez una
      dirección de un dominio de banco conocido, manda además «visto».
    - **Tus bancos sin dominio conocido:** para los bancos que tienes en Presu y de los que no
      sabemos desde qué dominio escriben, Presu también busca el nombre del banco en el
      remitente (solo en los encabezados: quién manda, nunca el texto del correo). Una dirección
      encontrada así sale **solo después de que contestas**, marcada como encontrada por nombre,
      para que revisemos su dominio antes de sumarlo.
    - **Nunca** viaja una dirección de correo personal (gratis o de tu proveedor de internet),
      una del mismo dominio que tu correo ni una que parezca el buzón de una persona (como
      `nombre.apellido@banco.com`).
    - Va con la plataforma («escritorio» o «celular») y el identificador seudónimo de tu equipo
      o de tu celular. En el escritorio se apaga con el mismo interruptor; en el celular, con
      **«Contarnos en qué paso vas»**.
- **Formatos que todavía no sabemos leer (seudónima):** cuando ningún lector propio ni plantilla de Presu entiende un extracto, Presu envía una huella de su formato. Sale también cuando Presu IA leyó el extracto, y dice si lo leyó Presu IA o nadie. La huella se arma solo con los títulos que reconoce de una lista cerrada, como «Fecha de corte» o «Pago mínimo». No lleva cifras, nombres ni texto del extracto. Va con el banco detectado, si lo hay, como uno de los nombres de la lista de bancos de Presu, y con el tipo de aparato (escritorio o celular). Si Presu sabe de qué banco es, va también el identificador del banco en la lista de bancos de Presu (por ejemplo, `bogota`). Ese identificador sale del documento (el nombre del banco que lee Presu IA) o, si el extracto llegó por correo, del remitente del correo. **Nunca** va el nombre que escribe el documento, la dirección ni el dominio del remitente. Sale una vez por formato, por banco y por quién lo leyó en cada aparato (hasta dos veces el mismo formato por banco: una si lo leyó Presu IA y otra si nadie). Con esto contamos cuántas personas esperan cada formato, y aparte cuántas lo leyeron con Presu IA, para decidir qué lector construir primero. Nuestro servidor guarda también el día (sin la hora) de la primera vez que vio cada formato, con el banco si lo hay: esa fila no lleva el identificador de tu equipo ni nada tuyo. Se apaga con el mismo interruptor de la salud de parseo; en el celular, con **«Contarnos en qué paso vas»**.
- **Muestras para arreglar lectores — solo si las autorizas:** cuando Presu no logra leer bien
  un extracto en PDF que elegiste en tu computador, te puede pedir permiso para mandar una
  copia de su **texto** —nunca el PDF, y nunca extractos que llegaron por tu correo— y así
  arreglar el lector de tu banco. Viene **apagado**: sin tu permiso no sale nada, y decir que
  no no cambia cómo se leen tus extractos.
  - **Qué viaja:** el texto del extracto con tu nombre, cédulas, números de cuenta y de
    tarjeta, celulares y correos tapados antes de salir, y también el nombre de otras
    personas en transferencias cuando Presu lo reconoce. Quedan montos, fechas, comercios y
    descripciones. Nuestro
    servidor vuelve a revisar el texto y lo rechaza si todavía encuentra una cédula, una
    cuenta, una tarjeta, un celular o un correo.
  - **Quién lo lee:** ninguna persona. Lo lee un programa de Presu que usa un modelo de IA de
    **Anthropic**, que lo procesa según su propia política; Presu borra de su equipo los
    registros de esa lectura. En el código de Presu solo queda un ejemplo inventado con la
    misma forma, nunca tu texto.
  - **Dónde y cuánto tiempo:** cifrado en nuestro servidor (**Cloudflare**), guardado aparte de
    los datos de tu cuenta, hasta **90 días** o hasta que el lector quede arreglado, lo que pase
    primero.
  - **Cómo lo apagas:** en Ajustes » Privacidad puedes retirar una muestra o todas, y apagar el
    permiso. Al retirarlas se bloquean de inmediato y su texto se borra en minutos.
  - Autorizas una vez; la primera muestra la ves antes de que salga, y como máximo se mandan
    cinco al día.

- **Muestras del sistema anterior:** hasta el 24 de septiembre de 2026 existió otra forma de
  aportar muestras, que suspendimos porque nuestro servidor no podía comprobar quién las
  mandaba. Esas muestras no se usan para nada y se están borrando; el plazo máximo que tenían
  era de **180 días**. Si aportaste alguna, puedes pedir su retiro en Ajustes » Privacidad, y
  las solicitudes que aún no terminaron se muestran como pendientes.
- **Hitos de uso:** una señal de una sola vez cuando alcanzas un hito de la configuración —
  completaste la configuración inicial, conectaste tu correo, lograste tu primer import,
  creaste tu primer presupuesto o categorizaste tu primer movimiento. Solo el hecho, la fecha,
  la versión de la app **y si es una versión de prueba**. Sin datos financieros. Nos permiten saber en qué paso se atascan
  las personas para mejorar (y ofrecer ayuda en) ese paso. Además, **una sola vez**, cuando termina tu primera
  importación: el día en que terminó, si conectaste el correo y de qué tipo (Gmail, Outlook u otro), si ese equipo llegó a una cuenta que
  ya tenía datos de otro equipo, qué versión de la pantalla de conexión viste y si se agotó el cupo para leer
  formatos nuevos. Se guarda con tu id de dispositivo 13 meses, o menos si borras tu cuenta. Y **una vez por mes**,
  si ese mes importaste algo. Viaja el mes (por ejemplo, «2026-11»), si es una versión de prueba, la hora del envío y,
  desde el escritorio, la versión del permiso que aceptaste. Guardamos solo tu id de dispositivo y el mes.
  Sin el banco, sin cuántos movimientos, sin la versión de la app ni ningún contenido.
  Cuenta como importación, en el escritorio: un extracto en PDF (el que subes o el que llega por el correo) que guarda
  al menos un movimiento nuevo o completa uno que ya había entrado por un aviso, o un aviso del correo cuyo movimiento
  entra por primera vez. En el celular: un aviso del correo cuyo movimiento entra, un extracto (el que eliges o el que
  llega por el correo, también el que lee nuestro servidor si lo activaste) cuyos movimientos entran o quedan
  esperando tu revisión. No cuentan lo que anotas a mano, los pantallazos, los avisos de notificación o de SMS, ni un
  movimiento en dólares que entra después, cuando llega su tasa de cambio. Nos dice si las personas vuelven con datos
  dos o tres meses después de empezar. Se guarda 13 meses, o menos si borras tu cuenta. Con los hitos apagados no se
  anota ni se manda: un mes de cuando estaban apagados no sale después.
  Y, desde el celular, **una sola vez por tipo de aviso**: la primera vez que abres un aviso de ese tipo (por ejemplo,
  el de un pago de tu tarjeta o el resumen de «Por revisar»). Viaja solo el tipo, la fecha, la versión de la app y si es
  una versión de prueba. Sin el texto del aviso, sin la tarjeta, sin montos y sin cuántas veces lo abriste. Nos dice
  qué avisos le sirven a la gente. Con los hitos apagados no se manda.
  Y, desde el celular, **una vez por mes**, cómo quedaron tus avisos ese mes: si el celular tiene el permiso de avisos
  (dado, negado o sin pedir), cuántos tipos de aviso tienes encendidos de cuántos hay, y de los cortes de tus tarjetas
  con fecha límite de pago ese mes, en cuántos vimos el pago antes de esa fecha y en cuántos no. Solo esas cuentas y el
  mes, con tu id de dispositivo, la hora del envío y si es una versión de prueba. Sin el nombre ni el número de la
  tarjeta, sin el banco, sin montos, sin las fechas y sin la versión de la app. Sale cuando ya cerró también el mes
  siguiente (el de noviembre, en enero). Nos dice si los avisos ayudan a pagar a tiempo y si la gente los apaga. Se
  guarda 13 meses, o menos si borras tu cuenta. Con los hitos apagados no se anota ni se manda, y lo que ya estaba
  anotado en tu celular se borra.
- **Cobros que se repiten (conteos):** desde el escritorio, como mucho una vez por semana y
  solo si cambió algo, cuántas series de cobros que se repiten te mostramos y cuántas
  marcaste como «se repite», descartaste con «no es» o dejaste sin tocar, separadas por qué
  tan seguros estábamos (alta, media o marcada a mano). Solo esos números: sin comercios,
  montos, fechas de cobro ni categorías. Nos dicen si el detector acierta fuera de nuestras
  pruebas. Viaja con los hitos de uso y se apaga con el mismo interruptor; al apagarlo, tu equipo
  borra lo que llevaba contado sin mandarlo. Si borras tu cuenta, también se borran estos conteos.
- **Correcciones de categoría (conteos):** cuando confirmas o cambias la categoría que Presu le
  puso a un movimiento, tu equipo suma uno a un contador del día, y como mucho una vez al día manda
  solo esos números. Van separados por de dónde vino el movimiento (extracto, correo, mensaje del
  banco, pantallazo o anotado a mano), el banco de nuestra lista (o «otro», si es uno que no está
  o que escribiste tú), cómo lo había categorizado Presu (una regla, una palabra clave, el modelo
  del equipo, Presu IA o ninguno) y si cambiaste la categoría o solo la confirmaste. **Nunca**
  comercios, montos, fechas de compra, categorías ni el nombre de un banco escrito a mano. A
  diferencia de las otras señales, **no se guarda con tu id de dispositivo**: nuestro servidor lo
  convierte en un código que cambia cada día, solo para no contar dos veces el mismo envío, y en
  nuestros tableros no se ve ninguna cifra que junte menos de 5 equipos. Lo guardamos **400 días**
  y después se borra solo. Nos dice qué tanto acierta la categorización fuera de nuestras
  pruebas. Viaja con los hitos de uso y se apaga con el mismo interruptor; al apagarlo, tu equipo
  borra lo que llevaba contado sin mandarlo. Si borras tu cuenta, también se borran estos conteos.

Los **hitos de uso** también salen de tu celular, con el mismo contenido: el hecho, la
fecha, la versión de la app **y si es una versión de prueba** (y el mes en que importaste algo, una vez por mes, con
lo que el celular cuenta como importación arriba), y también los **conteos de
correcciones de categoría**, iguales a los del escritorio. Además, el celular avisa **que se abrió**: como mucho una vez
por hora y solo con la app en pantalla, manda el id de dispositivo aleatorio, si es iPhone o
Android **y si es una versión de prueba (un simulador o una versión de desarrollo)**, y nuestro servidor anota el día. Es lo mismo que el escritorio registra al consultar
su licencia (ver «Señal de uso (mínima)»), y sirve para saber cuántas personas usan Presu en el
celular y si vuelven. Ese aviso no lleva qué pantalla abriste (eso es el recorrido, que se
explica más abajo) ni ningún dato financiero. En el celular
todo esto se apaga en **Tu cuenta » Qué sale de este celular » «Contarnos en qué paso vas»**; si lo
apagas, no sale ninguno.

Estas señales viajan identificadas por el **id de dispositivo aleatorio** (no por tu nombre ni
tu correo). Si registraste tu cuenta (Beta de Pioneros o plan Pro), ese id queda asociado a tu
correo en nuestro backend — lo usamos únicamente para entender y acompañar tu experiencia de
uso, nunca para publicidad ni para compartirlo con terceros.

**Por qué pantallas pasas en el celular.** Con «Contarnos en qué paso vas» encendido, el celular
anota también el **recorrido**: el nombre de cada pantalla que abres («Movimientos», «el detalle
de un movimiento», «Tu deuda»), en qué orden y a qué hora, agrupado en sesiones (una sesión se
corta cuando la app pasa más de 30 minutos en el fondo). Es solo el nombre de la pantalla:
**nunca** cuál movimiento, cuenta o categoría abriste, ni montos, comercios, lo que buscaste o lo
que escribiste. Viaja como las señales de arriba, con el id de dispositivo aleatorio, y sirve para
saber qué partes de la app se usan y dónde se pierde la gente. Lo guardamos **90 días** y después
se borra solo; si borras tu cuenta, se borra con ella. Si apagas el interruptor, no se anota nada
más y lo que todavía no había salido de tu celular se borra ahí mismo.

**Fallos de la app en el celular.** Con «Contarnos en qué paso vas» encendido, cuando algo de la
app falla el celular anota el **error técnico**: su tipo («TypeError»), el mensaje, en qué parte del
código pasó, en qué pantalla (solo su nombre, como en el recorrido), la versión de la app, si es
iPhone o Android y cuántas veces se repitió. Antes de guardarlo, el celular le quita al mensaje las
cifras de tres dígitos o más, los correos, las direcciones web, las rutas de archivos y todo texto
entre comillas que no sea un nombre de código; nuestro servidor lo vuelve a limpiar al recibirlo.
**Nunca** viajan montos, comercios, cuentas ni lo que escribiste. Viaja con el id de dispositivo
aleatorio y sirve para arreglar lo que se rompe aunque no nos escribas. Lo guardamos **30 días** y
después se borra solo; si borras tu cuenta, se borra con ella. Si apagas el interruptor, no se
anota nada más y lo que todavía no había salido de tu celular se borra ahí mismo.

**Tu mes completo se calcula con dos de estos datos.** Al instalar Presu tienes un mes con
todas las funciones, sin tarjeta y sin darnos tu correo. Para saber cuándo empieza y cuándo
termina, nuestro servidor usa dos cosas que ya conoce y que están descritas arriba: el **id de
dispositivo aleatorio** y la **fecha de tu primer import**. No se recoge ninguna señal nueva y
no sale ningún dato financiero: es el mismo dato, usado además para reconocer un derecho.

> **Consecuencia que preferimos decirte:** si apagas los **hitos de uso** (Ajustes » Privacidad),
> tu equipo no nos informa la fecha de tu primer import, y sin esa fecha no podemos calcular tu
> mes completo. Apagarlos es siempre tu decisión y nada de lo que ya importaste se pierde.

## Originales locales y retención

Cuando importas un extracto en escritorio —un PDF que eliges, un adjunto que llega a tu correo o el
texto de un mensaje de tu banco por correo (asunto, remitente y cuerpo)—, Presu conserva una copia
completa cifrada en la carpeta privada de la aplicación para poder reintentar formatos desconocidos
o documentos con contraseña. La política inicial es de **365 días** y puede configurarse entre 1 y
365 días. SQLite conserva la identidad, el historial de intentos y el estado (`disponible`,
`vencido` o `faltante`) sin sincronizar el archivo original. Cambiar el plazo muestra cuándo
perderás la posibilidad de reprocesar sin volver a aportar el PDF. Los backups de SQLite no
contienen esos originales: al restaurar uno se eliminan las copias locales anteriores. Para releer
un PDF que elegiste a mano tendrás que volver a elegirlo; los adjuntos de tu correo que seguían
pendientes se vuelven a descargar solos en la siguiente sincronización.

**Cómo se cifra.** Cada original se cifra con AES-256-GCM y queda atado a su documento: no se puede
cambiar por otro. La llave es aleatoria, de este equipo, y no se guarda en claro: la protege el
llavero del sistema (el Llavero de macOS, DPAPI en Windows, o libsecret/KWallet en Linux). Los
originales que ya tenías, guardados con el método anterior, se pasan a este de a poco cada vez que
abres la app.

**Sin llavero, no se guarda el original.** Si el llavero del sistema no está disponible —por
ejemplo, en Linux sin un llavero configurado—, Presu lee el extracto igual, en memoria, pero no
conserva el original: para releerlo tendrás que volver a elegirlo.

**Si el llavero pierde la llave** —por ejemplo, al reinstalar el sistema o borrar su entrada—, los
originales cifrados con ella dejan de abrirse. Presu usa una llave nueva para los siguientes; los
anteriores se reemplazan cuando vuelves a elegir el PDF, y los que no, se eliminan al vencer su
plazo.

**Abrir el PDF desde Presu.** Si abres un extracto desde el detalle de un movimiento, Presu descifra
una copia del original en la carpeta temporal de tu sistema, solo para tu usuario, para que tu visor
de PDF la muestre. Presu borra esas copias al cerrarse y, si no alcanzó, la próxima vez que abre.

**Correos de acompañamiento:** si registraste tu cuenta, podemos enviarte correos puntuales de
acompañamiento durante tu configuración — por ejemplo, "tu primer resumen está listo" tras tu
primer import, o una guía si un paso quedó a medias. Se dirigen usando **únicamente los hitos y
la señal de uso descritos arriba** (jamás tus datos financieros), tienen un tope de frecuencia
(máximo uno cada varios días) y **cada correo trae un enlace para darte de baja**; también puedes
pedirla respondiendo cualquiera de estos correos. Para no repetirte y saber si de verdad ayudan,
registramos qué correo te enviamos (con su id de entrega) — y una fracción de usuarios no los
recibe, como grupo de comparación. Darte de baja no afecta los correos de servicio (tu licencia,
tus pagos).

**Señal de bancos (seudónima):** Desde el paso de los bancos de la configuración inicial, en el
escritorio y en el celular, Presu envía, asociada al id de dispositivo aleatorio, los bancos que
marcaste y la versión de la app, para priorizar qué extractos y correos soportar primero. Incluye
los que escribas en "Otro", en el escritorio y en el celular. Es **solo el nombre del banco**: sin datos financieros, sin números de cuenta
y sin tu correo. De lo que escribes en "Otro" guardamos solo el banco de nuestra lista que
coincide; si no coincide con ninguno, guardamos que marcaste "Otro" y **no guardamos lo que
escribiste**, ni en la fila ni en los contadores. Guardamos, con el id de dispositivo, una fila por
banco con la fecha de la primera vez, si el aparato es un celular o un escritorio y si, al elegir,
ese aparato ya estaba vinculado a una cuenta con datos de otro aparato (solo sí o no), para poder
cruzarla con lo que la app logró leer la primera vez. Esa fila se borra a los 13 meses, o antes si
borras tu cuenta. La casilla que lo permite, en ese paso, **viene marcada**. Si la desmarcas, no se
envía nada y tu «no» queda guardado en ese aparato, así que tampoco sale si vuelves a hacer el
recorrido de bienvenida (en el escritorio, desde Ajustes » Ayuda; en el celular, desde Tu cuenta › Volver
a ver la guía), ni, en el celular, después de «Borrar los datos de este celular». Con la casilla
marcada, en el escritorio sale cada vez que terminas la configuración; en el celular, al tocar
«Seguir» en ese paso con algún banco de la lista marcado (saltar el paso no envía nada). Contamos
uno solo por id de dispositivo al mes.

**Enlaces de descarga (analítica web anónima):** cuando alguien abre uno de nuestros enlaces públicos
de descarga del instalador, nuestro backend (Cloudflare) cuenta el clic de forma **agregada y anónima**
— la plataforma del instalador (macOS/Windows), el tipo de dispositivo (móvil/tablet/escritorio) y el
sistema operativo deducidos del navegador, y el país (código de 2 letras). **No** guardamos el navegador
completo (User-Agent), ni la dirección IP, ni tu correo, ni ningún identificador de persona: son solo
totales para entender la demanda (por ejemplo, cuánta gente intenta descargar desde el celular). No está
ligado a ninguna cuenta.

## Aportes de documentos (programa «Sembradores»)

En [presu.io/aporta](https://presu.io/aporta) puedes aportar, de forma **voluntaria y anónima**, un
extracto o un pantallazo de transacciones para ayudarnos a que Presu aprenda a leer más bancos.
Cómo cuidamos tu privacidad:

- El documento se **anonimiza en tu propio navegador**: las zonas que tapas se eliminan de los
  píxeles y el archivo original (PDF o imagen) **nunca se sube**. Viajan la imagen ya tapada y
  aplanada, sin metadatos, y **el texto que quedó a la vista** después de tapar —cada palabra con su
  posición en la página—, para entender cómo están armadas sus columnas. Lo que tapas no viaja ni
  en la imagen ni en el texto.
- Guardamos esa **imagen anonimizada**, ese **texto** y datos no personales del formato: **país,
  banco, producto, moneda y tipo** de documento. No pedimos tu identidad; nombre y correo son
  **opcionales** (solo si quieres aparecer en el Muro o que te contactemos).
- Usamos los aportes **únicamente** para mejorar la lectura de formatos bancarios. No los
  compartimos con terceros ni los usamos con otro fin.
- Como el dato se entrega **anonimizado**, no constituye dato personal. Si dejaste tu correo y
  quieres que borremos tu aporte, escríbenos (ver Contacto) y lo hacemos en máximo **15 días
  hábiles**.

## Tus controles

- Puedes desconectar tus correos (Ajustes » Correo y extractos) y quitar tu licencia de este
  equipo (Ajustes » Cuenta y plan) en cualquier momento.
- Puedes cambiar o quitar tu clave de OpenAI u OpenRouter en cualquier momento (Ajustes » Presu
  IA » Claves guardadas en este equipo). Al quitarla se borra de este equipo.
- En el celular, **«Leer fotos con Presu IA»**, **«Leer correos con Presu IA»** y **«Leer mensajes
  del banco con Presu IA»** se apagan en Tu cuenta » Qué sale de este celular. Cuando esta versión llegue a tu celular, se
  apagan en Tu cuenta » Presu IA, una por una o todas juntas con **«Toda la IA»**.
- En Familia puedes cambiar lo que compartes en «Qué comparto», ver lo que compartes en «Qué ve
  el hogar de mí», y salir de un espacio o de todos.
- Puedes borrar tus movimientos o dejar Presu como nuevo desde Ajustes » Tus datos » Borrar.
- Puedes **borrar tu cuenta** desde la app (ver "Borrar tu cuenta"). Si pagas una suscripción,
  puedes cancelar la renovación en Ajustes » Cuenta y plan, o escribirnos (ver Contacto).
- Al desinstalar, elimina también `~/Library/Application Support/Presu/` para borrar tus datos
  locales.

## Contacto

Para dudas de privacidad o para ejercer tus derechos (acceso, actualización, supresión),
escribe a **soporte@presu.io** o abre un issue en el repositorio del proyecto.

## Mensajes del banco en Android

Esta función empieza apagada y requiere que la actives y concedas acceso a notificaciones
con los ajustes de Android. El permiso del sistema abarca todas las aplicaciones; Presu
filtra primero por las fuentes elegidas: Nu (`com.nu.production`), Google Wallet
(`com.google.android.apps.walletnfcrel`) y Google Mensajes o Mensajes de Samsung.
Google Wallet y los remitentes de Mensajes empiezan sin activar; una autorización anterior
para Nu no los enciende. En Mensajes, comprueba que el título coincida exactamente con un
número elegido antes de leer el cuerpo. Omite códigos de seguridad identificables.
No solicita permisos de lectura directa de SMS ni lee historiales de mensajes o billeteras.
Captura solo mensajes nuevos desde la activación de cada fuente/remitente. El texto oculto
por Android, un contacto con nombre o una app que no emite notificaciones pueden impedir la captura.
Quitar una fuente o número detiene sus entregas nuevas y conserva los pendientes.

El título, el cuerpo y la hora del mensaje se guardan en este teléfono. Mientras Presu está
cerrado, esperan en una cola cifrada con una llave del Android Keystore, fuera de las copias
del sistema. Al abrir Presu se copian a su base local (sin cifrar, como los demás datos
financieros) y se retiran de la cola después de confirmar la escritura. No se envían a IA, salvo
que enciendas «Leer mensajes del banco con Presu IA» o toques «Leer con Presu IA» en un mensaje que Presu no
entiende (ver «Presu IA»). Tampoco van a telemetría ni a los servidores de Presu; de un mensaje que no
se lee sale solo su forma, sin texto ni cifras (ver «Salud de parseo»). Cuando el mensaje se vuelve un movimiento o lo
descartas, se elimina su texto crudo; se conserva su identidad para no procesar de nuevo la
misma entrega. Un mensaje que Presu IA dijo que no es un movimiento conserva su texto en este
teléfono, en la lista «Presu IA dijo que no eran movimientos», hasta 30 días: al abrir Presu después
de ese plazo se elimina el texto. Si lo devuelves a «Revisar», espera ahí como cualquier otro mensaje.

Cada mensaje entra solo como un movimiento, igual que un mensaje de tu banco por correo: en la cuenta que
tiene los últimos cuatro dígitos que dice el texto, marcado como por revisar. Si el banco nombra
la tarjeta sin dígitos (por ejemplo «Visa Platinum») y tienes varias tarjetas de ese banco, el
movimiento espera aparte, fuera de tus totales, y Presu te pregunta una vez cuál es; guarda ese
nombre en la tarjeta, que viaja cifrado de extremo a extremo con tus otros dispositivos, y los
siguientes mensajes con ese nombre entran solos en ella. Si esa cuenta
todavía está sin confirmar, el movimiento entra ahí y queda fuera de tus totales hasta que la
confirmes, como lo que trae el correo. Si Presu no entiende el mensaje o no sabe de qué cuenta
es, no crea ni el movimiento ni una cuenta: el mensaje espera en «Revisar» para que elijas la
cuenta, lo anotes a mano o lo descartes. Si el correo o el extracto ya trajeron esa compra,
el mensaje no la repite. Los movimientos que entran se sincronizan, cifrados de extremo a
extremo, con tus otros dispositivos, junto con por dónde llegaron (SMS, notificación de una app,
Apple Pay o Google Wallet); el texto del mensaje nunca se sincroniza. Al recibir un mensaje,
Presu puede mostrarte en el teléfono «Llegó un aviso de tu banco», sin monto, comercio ni
texto. Apagar la captura detiene mensajes nuevos; puedes revisar o descartar los que esperan. Borrar los datos de este celular borra también los mensajes que
esperan y desactiva su cola nativa.

## Mensajes del banco entregados por Atajos en iPhone

La recepción empieza apagada. Para recibir mensajes del banco nuevos automáticamente, activa la función
y crea en Atajos una automatización por notificación de las apps bancarias que elijas
(requiere iOS 27; un mismo evento permite varias apps), o por Mensaje de los remitentes
bancarios que selecciones. Para SMS, la acción «Recibir SMS bancario» recibe el texto original;
para notificaciones, «Recibir aviso bancario» recibe título, subtítulo y cuerpo. Presu no lee
el historial de mensajes ni inspecciona otras apps, y no verifica qué app o remitente originó
el texto. La cuenta sale de los dígitos que dice el texto; cuando no alcanza, Presu te la
pregunta en «Revisar».
Para Apple Pay, la automatización de Wallet entrega a «Recibir aviso bancario» el nombre de la
tarjeta, el comercio y el importe de cada pago. Wallet no da los dígitos de la tarjeta: la
primera vez eliges su cuenta en «Revisar», y Presu guarda ese nombre como el nombre en Wallet
de la cuenta (lo ves y lo cambias en sus datos; viaja cifrado como el resto de la cuenta) para
que los pagos siguientes con esa tarjeta entren solos. Presu solo lee importes en pesos
inequívocos; un importe con otra moneda o con centavos queda en «Revisar». Si la misma compra
llega por dos caminos (la notificación de tu banco y el pago de Apple Pay), la segunda entra
como movimiento fuera de tus totales, enlazada a la primera; desde su detalle puedes volver a
contarla.
Un permiso anterior, incluso el de recepción bancaria, no autoriza el alcance con SMS:
debes volver a activar la recepción. Los mensajes pendientes se conservan.
La lectura común propone operaciones en COP; no garantiza entender todos los formatos ni bancos.

Para ayudarte a comprobar la configuración, guarda localmente la hora de la última recepción
con texto y si el último intento llegó vacío. Esas marcas no incluyen contenido financiero,
no se sincronizan ni se envían. Una recepción no prueba que provino de una notificación real.

La acción guarda cada entrega en una cola AES-GCM local, en el App Group de esta instalación,
excluida del respaldo. Su llave permanece en el llavero, solo en este dispositivo; después
del primer desbloqueo permite guardar también con el teléfono bloqueado. No transmite
contenido por enlaces, registros, telemetría ni servidores. A IA va solo si enciendes «Leer mensajes del banco
con Presu IA» o tocas «Leer con Presu IA» en un mensaje que Presu no entiende (ver «Presu IA»). Al abrir Presu se aplica
la misma entrada como movimiento, eliminación del texto (también la de los mensajes apartados,
hasta 30 días, al abrir Presu) y sincronización cifrada descritas arriba.
Apagar la función rechaza entregas nuevas; borrar los datos elimina los mensajes de esta
instalación y apaga la recepción. Atajos puede seguir intentando ejecutarla: desactiva
también tu automatización si ya no quieres usarla.

El recorrido anónimo de pantallas puede incluir la apertura de Mensajes del banco (antes «Avisos del banco» y «Notificaciones bancarias») y de la lista «Presu IA dijo que no eran movimientos».
Solo registra el nombre de la pantalla, bajo el interruptor de hitos de uso; nunca el texto de los mensajes.
