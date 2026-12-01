const cartaData = [
  {
    id: "menu-4-copas",
    titulo: "Menú 4 de Copas",
    guino: "El más bajo del mazo, digo del barrio!!!",
    nota: "Válido de lunes a viernes (no feriados ni vísperas).",
    subsecciones: [
      {
        platos: [
          { nombre: "Ensalada Fresca", desc: "Mix de verdes, atún, tomate, huevo y choclo.", precio: "$ 10.500", img: "img/platos/ensalada-fresca.jpg" },
          { nombre: "Mini Caesar", desc: "Mix de verdes, pollo, croutones y queso parmesano.", precio: "$ 11.000", img: "img/platos/mini-caesar.jpg" },
          { nombre: "Fetuccini Caseros", desc: "Con salsa bolognesa, mixta o fileto.", precio: "$ 9.000", img: "img/platos/fetuccini.jpg" },
          { nombre: "Bondiolita", desc: "Con salsa portuguesa y puré o fritas.", precio: "$ 9.500", img: "img/platos/bondiolita.jpg" },
          { nombre: "Wok de Pasta, Pollo y Vegetales", desc: "Salteado de pasta, pollo y vegetales.", precio: "$ 8.500", img: "img/platos/wok-pasta.jpg" },
          { nombre: "Muslito Deshuesado al Limón", desc: "Con ensalada mixta o puré.", precio: "$ 9.500", img: "img/platos/muslito.jpg" },
          { nombre: "Milanesa de Berenjenas Napolitana", desc: "Con puré.", precio: "$ 8.500", img: "img/platos/mila-berenjena-napo.jpg" },
          { nombre: "Supremita de Pollo a la Suiza", desc: "Con papas fritas.", precio: "$ 10.500", img: "img/platos/supremita-suiza.jpg" },
          { nombre: "Ñoquis Caseros", desc: "Con salsa de tomate c/ albóndigas.", precio: "$ 8.400", img: "img/platos/noquis-albondigas.jpg" },
          { nombre: "Milanesitas de Pollo", desc: "Con salsa de puerros y puré o fritas.", precio: "$ 10.500", img: "img/platos/milanesitas-pollo.jpg" },
          { nombre: "Milanesita de Ternera Napolitana", desc: "Con puré o fritas.", precio: "$ 11.000", img: "img/platos/milanesita-ternera.jpg" },
          { nombre: "Mini Bife 7 de Espadas", desc: "Con papas fritas, huevo frito y cebollas caramelizadas.", precio: "$ 17.900", img: "img/platos/mini-bife-7-espadas.jpg", destacado: "★ Siete de Espadas" }
        ]
      }
    ]
  },
  {
    id: "achuras",
    titulo: "Achuras, Provoletas y más",
    guino: "Para arrancar la primera",
    subsecciones: [
      {
        platos: [
          { nombre: 'Chorizo "Chacarero" grande XXXL', desc: "Clásico de parrilla a las brasas.", precio: "$ 7.500", img: "img/platos/chorizo.jpg" },
          { nombre: "Morcilla", desc: "A las brasas.", precio: "$ 6.900", img: "img/platos/morcilla.jpg" },
          { nombre: "Empanadas de Carne Cortada a Cuchillo", desc: "Fritas o al horno.", precio: "$ 3.900", img: "img/platos/empanadas.jpg" },
          { nombre: "Riñón", desc: "Media porción / Porción entera.", precio: "$ 10.900 / $ 16.900", img: "img/platos/rinon.jpg" },
          { nombre: "Chinchulín", desc: "Media porción / Porción entera.", precio: "$ 9.700 / $ 14.500", img: "img/platos/chinchulin.jpg" },
          { nombre: "Mollejas", desc: "Media porción / Porción entera.", precio: "$ 21.500 / $ 29.600", img: "img/platos/mollejas.jpg" },
          { nombre: "Provoleta", desc: "Fundida a las brasas.", precio: "$ 10.000", img: "img/platos/provoleta.jpg" },
          { nombre: "Provoleta Suprema", desc: "Morrón, jamón, tomate, cebolla, huevo, zanahoria y rúcula.", precio: "$ 13.500", img: "img/platos/provoleta-suprema.jpg", destacado: "★ La Favorita" },
          { nombre: "Buñuelos de Acelga y Espinaca", desc: "Con alioli.", precio: "$ 9.500", img: "img/platos/bunuelos.jpg" },
          { nombre: "Milanesitas de Mozzarella", desc: "En espejo de salsa de tomates frescos.", precio: "$ 9.000", img: "img/platos/milanesitas-muzza.jpg" }
        ]
      }
    ]
  },
  {
    id: "brasas",
    titulo: "A las Brasas",
    guino: "Cartas bravas de la parrilla",
    subsecciones: [
      {
        subtitulo: "Personales",
        platos: [
          { nombre: "Vacío", desc: "400g.", precio: "$ 35.000", img: "img/platos/vacio.jpg" },
          { nombre: "Bife de Chorizo", desc: "400g.", precio: "$ 30.000", img: "img/platos/bife-chorizo.jpg" },
          { nombre: "Entraña", desc: "500g.", precio: "$ 39.000", img: "img/platos/entrana.jpg" },
          { nombre: "Pollo Deshuesado", desc: "Con guarnición.", precio: "$ 22.000", img: "img/platos/pollo-deshuesado.jpg" },
          { nombre: "Bondiola", desc: "Con guarnición.", precio: "$ 24.900", img: "img/platos/bondiola.jpg" },
          { nombre: "Lomo", desc: "350g.", precio: "$ 30.000", img: "img/platos/lomo.jpg" },
          { nombre: "Picaña", desc: "400g.", precio: "$ 28.000", img: "img/platos/picana.jpg" },
          { nombre: "Ojo de Bife", desc: "400g.", precio: "$ 38.000", img: "img/platos/ojo-bife.jpg" },
          { nombre: "Matambre a la Pizza", desc: "Con guarnición.", precio: "$ 32.000", img: "img/platos/matambre-pizza.jpg" }
        ]
      },
      {
        subtitulo: "Para Compartir",
        platos: [
          { nombre: "Vacío (Para compartir)", desc: "Corte a las brasas para compartir.", precio: "$ 55.000", img: "img/platos/vacio-compartir.jpg" },
          { nombre: "Asado Banderita", desc: "Corte a las brasas para compartir.", precio: "$ 48.000", img: "img/platos/asado-banderita.jpg" },
          { nombre: "Bife de Chorizo Mariposa", desc: "Corte a las brasas para compartir.", precio: "$ 56.500", img: "img/platos/bife-mariposa.jpg" },
          { nombre: "Entraña (Para compartir)", desc: "Corte a las brasas para compartir.", precio: "$ 68.000", img: "img/platos/entrana-compartir.jpg" }
        ]
      }
    ]
  },
  {
    id: "tablas",
    titulo: "Tablas",
    guino: "Para jugar en equipo",
    subsecciones: [
      {
        platos: [
          { nombre: "Tabla Especial", desc: "Asado, chorizo o morcilla, pollo, bondiola, chinchu, riñón. Con papas fritas y ensalada.", precio: "$ 59.500", img: "img/platos/tabla-especial.jpg" },
          { nombre: "Tabla de Vegetales", desc: "Papa, cebolla, tomate, morrón, choclo, berenjena, zuccini, batata y calabaza.", precio: "$ 42.000", img: "img/platos/tabla-vegetales.jpg" },
          { nombre: "Tabla Premium (Selección de carnes)", desc: "Picaña, ojo de bife y lomo, con vegetales grillados. Con papas fritas o ensalada.", precio: "$ 79.000", img: "img/platos/tabla-premium.jpg" },
          { nombre: "Tabla Falta Envido (Comen 3)", desc: "1 provoleta, bife de chorizo 900g, papas y batatas fritas, puré de papas y de calabaza, 2 huevos fritos, panceta, cebolla, tomate grillado y choclo.", precio: "$ 95.000", img: "img/platos/tabla-falta-envido.jpg", destacado: "★ Ancho de Espadas" }
        ]
      }
    ]
  },
  {
    id: "guarniciones",
    titulo: "Guarniciones y Ensaladas",
    guino: "El acompañamiento que no falla",
    subsecciones: [
      {
        subtitulo: "Guarniciones",
        platos: [
          { nombre: "Papas, Batatas o Mix de Fritas", desc: "Media porción / Porción completa.", precio: "$ 4.900 / $ 8.700", img: "img/platos/fritas.jpg" },
          { nombre: "Puré de Papas o Calabaza", desc: "Tamaño único.", precio: "$ 10.000", img: "img/platos/pure.jpg" }
        ]
      },
      {
        subtitulo: "Ensaladas — De la Huerta",
        nota: "Ingredientes a elección: lechuga, tomate, zanahoria, cebolla, huevo, rúcula.",
        platos: [
          { nombre: "3 Ingredientes", desc: "Armala con 3 ingredientes de la huerta a elección.", precio: "$ 7.500", img: "img/platos/ensalada-3.jpg" },
          { nombre: "4 Ingredientes", desc: "Armala con 4 ingredientes de la huerta a elección.", precio: "$ 8.500", img: "img/platos/ensalada-4.jpg" },
          { nombre: "Adicional Parmesano", desc: "Extra de queso parmesano.", precio: "$ 3.500", img: "img/platos/parmesano.jpg" }
        ]
      },
      {
        subtitulo: "Ensaladas — De Autor",
        platos: [
          { nombre: "Especial", desc: "Pollo, lechuga, tomate, zanahoria y huevo.", precio: "$ 17.500", img: "img/platos/ensalada-especial.jpg" },
          { nombre: "Rúcula y Parmesano", desc: "Finas hojas de rúcula y hebras de parmesano.", precio: "$ 9.000", img: "img/platos/rucula-parmesano.jpg" },
          { nombre: "Caesar", desc: "Lechuga, pollo, croutones, parmesano y aderezo Caesar.", precio: "$ 19.600", img: "img/platos/caesar.jpg" }
        ]
      }
    ]
  },
  {
    id: "cocina",
    titulo: "Algo de Cocina",
    guino: "Clásicos de bodegón",
    subsecciones: [
      {
        platos: [
          { nombre: "Tortilla de Papas", desc: "Sola o con cebolla.", precio: "$ 10.000", img: "img/platos/tortilla.jpg" },
          { nombre: "Tortilla de Papas a la Española", desc: "Clásica tortilla a la española.", precio: "$ 13.500", img: "img/platos/tortilla-espanola.jpg" },
          { nombre: "Revuelto Gramajo", desc: "Clásico porteño.", precio: "$ 15.500", img: "img/platos/gramajo.jpg" },
          { nombre: "Pollo al Verdeo", desc: "Con guarnición.", precio: "$ 18.500", img: "img/platos/pollo-verdeo.jpg" },
          { nombre: "Pollo al Champignón", desc: "Con guarnición.", precio: "$ 19.700", img: "img/platos/pollo-champignon.jpg" },
          { nombre: "Bondiola a la BBQ", desc: "Con batatas fritas.", precio: "$ 20.600", img: "img/platos/bondiola-bbq.jpg" },
          { nombre: "Costillitas de Cerdo a la Riojana", desc: "Con papas españolas, huevos fritos, morrones y arvejas.", precio: "$ 22.300", img: "img/platos/riojana.jpg" },
          { nombre: "Wok de Lomo", desc: "Con vegetales salteados, salsa de soja y fideos.", precio: "$ 18.500", img: "img/platos/wok-lomo.jpg" },
          { nombre: "Wok de Pollo", desc: "Con vegetales salteados, salsa de soja y fideos.", precio: "$ 16.900", img: "img/platos/wok-pollo.jpg" },
          { nombre: 'Risotto "Falta Envido"', desc: "Arroz azafranado, daditos de pollo, panceta, hongos de pino y champignones.", precio: "$ 19.200", img: "img/platos/risotto.jpg", destacado: "★ Especial de la Casa" },
          { nombre: "Salmón Rosado del Pacífico", desc: "Con vegetales grillados.", precio: "Consultar", img: "img/platos/salmon.jpg" }
        ]
      }
    ]
  },
  {
    id: "milanga",
    titulo: "Doña Milanga",
    guino: "Nunca te deja a pie",
    subsecciones: [
      {
        platos: [
          { nombre: "Milanesa con Guarnición", desc: "Clásica de carne con guarnición.", precio: "$ 21.000", img: "img/platos/milanesa.jpg" },
          { nombre: "Milanesa Napolitana c/ Guarnición", desc: "Con salsa, jamón, mozzarella y guarnición.", precio: "$ 25.000", img: "img/platos/milanesa-napo.jpg" },
          { nombre: "Suprema con Guarnición", desc: "De pollo con guarnición.", precio: "$ 19.000", img: "img/platos/suprema.jpg" },
          { nombre: "Suprema Napolitana c/ Guarnición", desc: "De pollo a la napolitana con guarnición.", precio: "$ 24.000", img: "img/platos/suprema-napo.jpg" },
          { nombre: "Suprema Maryland (Para compartir)", desc: "Con papas pay, banana frita, panceta, crema de choclo, huevo frito, morrón y arvejas.", precio: "$ 26.500", img: "img/platos/maryland.jpg", destacado: "★ Para Compartir" },
          { nombre: "Milanesa de Berenjena", desc: "Con puré de calabaza.", precio: "$ 14.900", img: "img/platos/mila-berenjena.jpg" }
        ]
      }
    ]
  },
  {
    id: "pastas",
    titulo: "Pastas Caseras",
    guino: "Como las del domingo",
    subsecciones: [
      {
        subtitulo: "Pastas",
        platos: [
          { nombre: "Tagliatelle", desc: "Pasta casera.", precio: "$ 12.900", img: "img/platos/tagliatelle.jpg" },
          { nombre: "Sorrentinos de Mozzarella y Jamón", desc: "Pasta rellena casera.", precio: "$ 14.500", img: "img/platos/sorrentinos-jyq.jpg" },
          { nombre: "Ravioles de Carne Braseada", desc: "Pasta rellena casera.", precio: "$ 15.900", img: "img/platos/ravioles.jpg" },
          { nombre: "Ñoquis", desc: "Caseros.", precio: "$ 9.500", img: "img/platos/noquis.jpg" },
          { nombre: "Lasagna Casera", desc: "Gratinada al horno.", precio: "$ 16.900", img: "img/platos/lasagna.jpg" },
          { nombre: "Sorrentinos de Calabaza", desc: "Pasta rellena casera.", precio: "$ 11.300", img: "img/platos/sorrentinos-calabaza.jpg" }
        ]
      },
      {
        subtitulo: "Salsas",
        platos: [
          { nombre: "Fileto / Blanca / Mixta / Rosa", desc: "A elección.", precio: "$ 2.900", img: "img/platos/salsa-fileto.jpg" },
          { nombre: "Bolognesa", desc: "Salsa bolognesa casera.", precio: "$ 3.300", img: "img/platos/salsa-bolognesa.jpg" },
          { nombre: "Estofado de Carne / 4 Quesos", desc: "A elección.", precio: "$ 3.800", img: "img/platos/salsa-estofado.jpg" },
          { nombre: "Champignones a la Crema", desc: "Salsa cremosa con champignones.", precio: "$ 4.100", img: "img/platos/salsa-champignon.jpg" }
        ]
      }
    ]
  },
  {
    id: "sanguches",
    titulo: "Hamburguesas y Sándwiches",
    guino: "La mano ganadora entre panes",
    subsecciones: [
      {
        platos: [
          { nombre: "Falta Envido", desc: "Hamburguesa, queso, huevo doble, panceta, cebolla y fritas.", precio: "$ 12.900", img: "img/platos/sanguche-falta-envido.jpg", destacado: "★ Ancho de Espadas" },
          { nombre: "Uno de Espadas", desc: "Suprema, tomate, lechuga, queso y papas fritas.", precio: "$ 11.800", img: "img/platos/uno-espadas.jpg" },
          { nombre: "Siete de Oro", desc: "Pollo, queso, barbacoa, zanahoria, lechuga y fritas.", precio: "$ 9.999", img: "img/platos/siete-oro.jpg" },
          { nombre: "Flor", desc: "Chorizo XL, panceta, queso, criolla y fritas.", precio: "$ 8.900", img: "img/platos/flor.jpg" },
          { nombre: "Vale Cuatro", desc: "Lomito, tomate, jamón, queso, lechuga, cebolla, zanahoria, rúcula y papas fritas.", precio: "$ 16.500", img: "img/platos/vale-cuatro.jpg" },
          { nombre: "Truco", desc: "Vacío, huevo doble, panceta, lechuga, tomate y fritas.", precio: "$ 13.900", img: "img/platos/truco.jpg" },
          { nombre: "Re Truco", desc: "Bondiola, tomate, rúcula y parmesano + fritas.", precio: "$ 10.900", img: "img/platos/retruco.jpg" },
          { nombre: "Envido", desc: "Milanesa, jamón, queso, huevo y fritas.", precio: "$ 11.500", img: "img/platos/envido.jpg" }
        ]
      }
    ]
  },
  {
    id: "infantil",
    titulo: "Menú Infantil",
    guino: "Para los futuros campeones",
    subsecciones: [
      {
        platos: [
          { nombre: "Hamburguesa con Queso", desc: "Con papas fritas y bebida.", precio: "$ 22.000", img: "img/platos/infantil-burger.jpg" },
          { nombre: "Supremita con Puré", desc: "Con bebida.", precio: "$ 19.600", img: "img/platos/infantil-suprema.jpg" },
          { nombre: "Patitas de Pollo", desc: "Con papas fritas y bebida.", precio: "$ 17.900", img: "img/platos/infantil-patitas.jpg" }
        ]
      }
    ]
  },
  {
    id: "bebidas",
    titulo: "Bebidas",
    guino: "Para brindar la partida",
    subsecciones: [
      {
        subtitulo: "Sin Alcohol",
        platos: [
          { nombre: "Gaseosa Chica", desc: "500cc.", precio: "$ 4.800", img: "img/platos/gaseosa.jpg" },
          { nombre: 'Gaseosa Grande "Familiar"', desc: "1500cc.", precio: "$ 10.200", img: "img/platos/gaseosa-grande.jpg" },
          { nombre: "Agua Saborizada Chica", desc: "500cc.", precio: "$ 4.200", img: "img/platos/agua-saborizada.jpg" },
          { nombre: "Agua Saborizada Grande", desc: "1500cc.", precio: "$ 9.100", img: "img/platos/agua-saborizada-grande.jpg" },
          { nombre: "Agua", desc: "500cc (con o sin gas).", precio: "$ 4.000", img: "img/platos/agua.jpg" }
        ]
      },
      {
        subtitulo: "Limonadas",
        nota: "Sabores: Tradicional, con Menta y Jengibre, con Frutos Rojos, con Maracuyá.",
        platos: [
          { nombre: "Limonada Chica", desc: "Tradicional, Menta y Jengibre, Frutos Rojos o Maracuyá.", precio: "$ 4.800", img: "img/platos/limonada.jpg" },
          { nombre: "Limonada Grande", desc: "Tradicional, Menta y Jengibre, Frutos Rojos o Maracuyá.", precio: "$ 7.900", img: "img/platos/limonada-grande.jpg" }
        ]
      },
      {
        subtitulo: "Cervezas",
        platos: [
          { nombre: "Corona", desc: "710cc.", precio: "$ 12.900", img: "img/platos/corona.jpg" },
          { nombre: "Stella Artois", desc: "1 Lt.", precio: "$ 11.500", img: "img/platos/stella.jpg" },
          { nombre: "Andes Negra", desc: "1 Lt.", precio: "$ 10.600", img: "img/platos/andes-negra.jpg" },
          { nombre: "Andes IPA", desc: "1 Lt.", precio: "$ 10.000", img: "img/platos/andes-ipa.jpg" },
          { nombre: "Latas Andes", desc: "473cc.", precio: "$ 5.900", img: "img/platos/lata-andes.jpg" }
        ]
      },
      {
        subtitulo: "Aperitivos (con Gaseosa o Soda)",
        platos: [
          { nombre: "Gancia", desc: "Con gaseosa o soda.", precio: "$ 8.900", img: "img/platos/gancia.jpg" },
          { nombre: "Fernet", desc: "Con gaseosa o soda.", precio: "$ 8.900", img: "img/platos/fernet.jpg" },
          { nombre: "Cinzano", desc: "Con gaseosa o soda.", precio: "$ 8.900", img: "img/platos/cinzano.jpg" },
          { nombre: "Campari", desc: "Con gaseosa o soda.", precio: "$ 8.900", img: "img/platos/campari.jpg" },
          { nombre: "Aperol con Espumante", desc: "Con gaseosa o soda.", precio: "$ 8.900", img: "img/platos/aperol.jpg" }
        ]
      },
      {
        subtitulo: "Sidras y Espumantes",
        platos: [
          { nombre: "Sidra 1888", desc: "Botella.", precio: "$ 22.300", img: "img/platos/sidra-1888.jpg" },
          { nombre: "Champagne de la Casa - Extra Brut", desc: "Botella.", precio: "$ 18.700", img: "img/platos/champagne-casa.jpg" },
          { nombre: "Champagne Salentein Extra Brut", desc: "Botella.", precio: "$ 31.900", img: "img/platos/salentein.jpg" },
          { nombre: "Champagne Trumpeter Extra Brut", desc: "Botella.", precio: "$ 35.900", img: "img/platos/trumpeter.jpg" }
        ]
      }
    ]
  }
];