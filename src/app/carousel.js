function initCarousel() {
  const carouselInner = document.querySelector('.carousel-inner');
  const images = document.querySelectorAll('.carousel-inner img');
  const totalImages = images.length;
  const imageWidth = images[0].clientWidth + parseFloat(getComputedStyle(images[0]).marginRight);
  let currentIndex = 0;
  let isPaused = false;

//recetas de cada imagen
  const recipes = [
    "<strong>Receta de solomillo relleno de foie:</strong> <br><br><strong>Ingredientes:</strong> <br>- 1 solomillo de cerdo <br>- 1 paquete de foie (también sirve el paté de pato) <br>- 2 cebollas medianas <br>- 1 puerro <br>- 2 zanahorias <br>- Aceite de oliva <br>- Sal <br>- Pimienta <br>- Especias (opcional) <br>- 1 vasito de Pedro Ximénez <br>- Perejil picado <br><br><strong>Preparación de Solomillo relleno de foie:</strong> <br>El solomillo de cerdo es mejor comprarlo ya abierto y que esté listo para rellenar. Precalienta el horno a 180º. <br><br>Primero salpimentamos el solomillo y extendemos el foie encima. Es importante que quede todo cubierto. Después ciérralo bien. Para que no se abra podemos atarlo con un hilo. <br><br>Pon el solomillo enrollado en la bandeja del horno y añade un chorro de aceite. Si quieres utilizar especias, este es el momento de echarlas. Por último añade el vasito de Pedro Ximénez (Si no tienes puedes usar un vino fino, cualquiera sirve). <br><br>Corta las cebollas y el puerro en juliana y la zanahoria a rodajas y ponlas en los lados del solomillo. Añade otro chorro de aceite a las verduras y deja que se hornee a 180º unos tres cuartos de hora aproximadamente. <br><br>Trascurridos los 45 minutos, saca las verduras y tritúralas con el jugo que ha soltado el solomillo. Puedes añadir un vasito de caldo o agua si está muy espesa. Rectifica de sal. <br><br>Finalmente corta el solomillo en rodajas y vierte la salsa por encima. Espolvorea una pizca de perejil picado y tendrás listo tu solomillo relleno de foie.",
    "<strong>Receta de desayuno saludable:</strong> <br><br><strong>Ingredientes:</strong> <br>- 1 huevo hervido <br>- Pan de tu preferencia <br>- 1/2 palta <br>- Tomates cherry <br>- Sal a gusto <br><br><strong>Paso a paso:</strong> <br>1. Cortamos nuestra tostada favorita. <br>2. Colocamos la palta, un poco de sal, y el huevo hervido (puedes hacerlo poché para un resultado más delicioso). <br>3. Agregamos los tomates cherry y ¡listo! A comer" ,
    "<strong>Receta de ensalada griega:</strong> <br><br><strong>Ingredientes de la ensalada griega:</strong> <br>- 4 tomates <br>- 1 cebolla morada <br>- 1 pepino mediano <br>- 1 pimiento verde italiano <br>- 200 gr de queso feta <br>- 2 cucharadas de alcaparras <br>- 1 puñado de aceitunas negras con hueso <br>- 1 cucharada de vinagre de manzana <br>- Orégano al gusto <br>- Pimienta negra molida <br>- Aceite de oliva virgen extra <br>- Sal <br><br><strong>Cómo preparar ensalada griega:</strong> <br>Comenzaremos lavando bien los tomates y el pimiento verde. Cortamos los tomates a cuartos y el pimiento en rodajas. Pelamos la cebolla morada y la cortamos a tiras finas (juliana). Pelamos el pepino, lo cortamos por la mitad a lo largo y extraemos las pepitas con la ayuda de una cucharilla. Luego lo cortaremos en rodajas y cada una de ellas en cuatro partes. <br><br>Cortamos el queso feta en cubitos y con esto ya tendremos todos los ingredientes listos para montar la ensalada. En un bol grande incorporamos todos estos ingredientes junto con las aceitunas negras, las alcaparras, orégano al gusto, salpimentamos y agregamos un chorrito de aceite de oliva virgen extra. Mezclamos todo el conjunto y tendremos nuestra ensalada griega lista para llevar a la mesa.",
    "<strong>Receta de espagueti con jitomates rostizados:</strong> <br><br><strong>Ingredientes:</strong> <br>- 300 gramos de espagueti <br>- 8 jitomates partidos por la mitad <br>- 0.5 cebolla picada <br>- 2 dientes de ajo picados <br>- 1 cucharada de tomillo fresco picado <br>- 1 taza de queso parmesano <br>- 8 cucharadas de aceite de oliva <br>- 1 taza de caldo de verdura <br>- 1 taza de hojas de albahaca fresca <br>- 1 cucharada de paprika <br><br><strong>Preparación:</strong> <br>Coloca los jitomates boca abajo en una charola, barnízalos con aceite de oliva y salpimienta. Rostízalos a 200 ºC durante 20 minutos. Quítales la piel con mucho cuidado. <br><br>Sofríe el ajo, el tomillo y la cebolla con el aceite de oliva; cuando comiencen a dorar agrega los jitomates rostizados, machaca con un tenedor. Agrega una taza de caldo de verdura; salpimienta. <br><br>Cuece la pasta hasta que esté suave y mezcla con la salsa. Termina con la albahaca, la paprika y el queso parmesano. Sirve caliente.",
    "<strong>Receta de pechugas de pollo al limón con hierbas:</strong> <br><br><strong>Ingredientes:</strong> <br>- 1 limón (para rallar y rebanar) <br>- 4-6 pechugas de pollo deshuesadas y sin piel <br>- 4-5 ramitas de tomillo <br>- 4-5 ramitas de romero <br>- 4-5 ramitas de hojas de salvia <br>- 2 cucharadas de mantequilla sin sal <br>- 1 cabeza de ajo <br>- Sal y pimienta <br><br><strong>Instrucciones:</strong> <br>Precalienta el horno a 450°. <br><br>Usa la mantequilla para engrasar tu fuente para hornear. ¡Sé generoso! Esto también ayudará a que las pechugas de pollo no se peguen al plato. <br><br>Usa una toalla de papel para secar las pechugas de pollo por ambos lados. Luego, unta las pechugas de pollo con mantequilla por ambos lados. Sazona las pechugas de pollo con sal y pimienta. <br><br>Coloca las pechugas de pollo sazonadas en la fuente para hornear. <br><br>Ralla el limón sobre las pechugas de pollo, cuidando de no rallar la parte blanca para evitar un sabor amargo. <br><br>Corta el limón en rodajas finas y agrégalo encima, debajo y entre las pechugas de pollo. <br><br>Tritura 5-6 dientes de ajo y espárcelos en la fuente para hornear, junto con las ramitas de tomillo, romero y salvia. <br><br>Cubre las pechugas de pollo con papel pergamino, metiéndolo un poco debajo de los lados de la fuente para hornear para que queden ajustadas. <br><br>Hornea a 450° durante 20 minutos o hasta que la temperatura interna alcance 165° en la parte más gruesa. <br><br>Sirve con arroz salvaje y verduras a elección, como espárragos a la parrilla, judías verdes o col rizada salteada.",
    "<strong>Receta de merengue con berries:</strong> <br><br><strong>Ingredientes:</strong> <br>- 1 sobre de Merengue Gourmet <br>- 80 ml de agua tibia <br>- 400 ml crema para batir <br>- 2 cucharadas de azúcar flor <br>- 170 gr de yogurt natural <br>- 1 cucharadita de Esencia de Vainilla Gourmet <br>- 400 gr de berries <br>- 1 cucharadita de licor o jugo de naranja <br>- Azúcar flor (opcional) <br>- Chocolate Amargo en Polvo Gourmet para decorar <br><br><strong>Preparación:</strong> <br>Calentar el horno a 100ºC. <br>Mezclar el Merengue Gourmet con el agua tibia y batir a velocidad máxima hasta obtener un merengue duro y brillante. Extender el merengue sobre papel mantequilla y hornear por 1-1.5 horas. Enfriar y romper en trozos pequeños. <br><br>Batir la crema con el azúcar flor hasta obtener chantilly y luego agregar el yogurt natural. <br><br>Mezclar los berries con el licor o jugo de naranja y azúcar flor (opcional). <br><br>Armar los trifles en vasos individuales alternando capas de merengue, berries y crema. Decorar con chocolate en polvo y una frutilla.",
    "<strong>Receta de quiche de pollo:</strong> <br><br><strong>Ingredientes:</strong> <br>- 1 masa de pasta (o masa quebrada) <br>- 2 cucharadas de aceite de oliva <br>- 200 gramos de champiñones <br>- 6 huevos <br>- 100 ml de nata para cocinar <br>- 250 gramos de pollo (pechuga, pata deshuesada o muslo) <br>- 1 cebolla o cebolleta <br>- 1 pimiento rojo <br>- Sal y pimienta <br><br><strong>Preparación:</strong> <br>1. Engrasar un molde de tarta. Poner la masa quebrada y hacerle agujeros con un tenedor. Hornear 10 minutos a 180°C. <br>2. Calentar aceite en una sartén y añadir el pollo en trozos pequeños. <br>3. Cortar la cebolla, el pimiento y los champiñones en trozos pequeños. <br>4. Añadir la cebolla y champiñones a la sartén con el pollo casi cocido. Salpimentar. <br>5. Cocinar la mezcla revolviendo durante 5-10 minutos. <br>6. Verter la mezcla en la masa pre-horneada. <br>7. Batir los huevos y mezclarlos con la nata. Cubrir la mezcla en el molde de tarta. <br>8. Hornear el quiche durante 40 minutos o hasta que un palillo salga limpio. <br>9. Desmoldar y servir templado.",
    "<strong>Receta de chocotorta:</strong> <br><br><strong>Ingredientes:</strong> <br>- CasanCrem: 400 gramos <br>- Dulce de Leche: 400 gramos <br>- Galletitas Chocolinas: 3 paquetes de 250 gramos <br>- Crema: 150 gramos <br>- Leche: medio litro <br>- Chocolate cobertura: 300 gramos <br><br><strong>Paso a paso:</strong> <br>1. En un bowl, poner el CasanCrem junto con el dulce de leche y batir hasta lograr una mezcla homogénea. <br>2. Remojar las galletitas en leche. No las dejes mucho tiempo en remojo para evitar que se rompan. <br>3. Acomodar las galletitas en el molde y cubrir con una capa de la preparación de CasanCrem y dulce de leche. <br>4. Seguir alternando capas de galletitas y la mezcla hasta lograr cuatro capas. Enfriar. <br>5. Para la cobertura, calentar la crema casi hasta el punto de ebullición. <br>6. Verter la crema caliente sobre el chocolate picado o en trozos. Si tienes chocolate de cobertura, es ideal. <br>7. Bañar la Chocotorta con la mezcla de chocolate."
   ];

  // Ajustar el ancho total del carrusel
  carouselInner.style.width = `${totalImages * imageWidth}px`;
  function nextImage() {
    if (!isPaused) {
      let nextIndex = currentIndex + 1;
      
      // Detener el carrusel después de la imagen número 8
      if (nextIndex > 4) {
        clearInterval(carouselInterval); // Detener el intervalo
        return;
      }
      
      // Volver al inicio del carrusel si llegamos al final
      if (nextIndex == 4) {
        nextIndex = 0;
      }
  
      carouselInner.style.transition = 'transform 0.5s ease';
      carouselInner.style.transform = `translateX(-${nextIndex * imageWidth}px)`;
      
      currentIndex = nextIndex;
    }
  }
  
  
  let carouselInterval = setInterval(nextImage, 1500);

  // Pausar el carrusel cuando el mouse se posiciona sobre él
  carouselInner.addEventListener('mouseover', () => {
    isPaused = true;
  });

  // Reanudar el carrusel cuando el mouse se retira
  carouselInner.addEventListener('mouseout', () => {
    isPaused = false;
  });

  // Recalcular el ancho de la imagen si la ventana se redimensiona
  window.addEventListener('resize', () => {
    const newImageWidth = images[0].clientWidth + parseFloat(getComputedStyle(images[0]).marginRight);
    carouselInner.style.width = `${totalImages * newImageWidth}px`;
    carouselInner.style.transform = `translateX(-${currentIndex * newImageWidth}px)`;
  });

  // Asignar eventos de hover y click a todas las imágenes
  images.forEach((img, i) => {
    img.addEventListener('mouseover', () => {
      img.classList.add('hovered');
    });
    img.addEventListener('mouseout', () => {
      img.classList.remove('hovered');
    });

    img.addEventListener('click', () => {
      showRecipeModal(i); // Mostrar la receta correspondiente
    });
  });

  function showRecipeModal(index) {
    const existingModal = document.querySelector('.recipe-modal');
    if (existingModal) {
      document.body.removeChild(existingModal);
    }

    const modal = document.createElement('div');
    modal.classList.add('recipe-modal');
    modal.innerHTML = `
      <div class="recipe-content">
        <p>${recipes[index]}</p>
        <button class="close-btn">Cerrar</button>
      </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.close-btn');
    closeBtn.addEventListener('click', () => {
      document.body.removeChild(modal);
    });
  }
}

export default initCarousel;
