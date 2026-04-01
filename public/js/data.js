// Datos locales (se pueden reemplazar por llamadas a API)
export const DATA = {
  enemigos: [
    {"id":1,"name":"Bandido","Tier":"1","Velocidad":"3","Vida":"20","Armadura":"0","Daño":"2d6","Rango":"1","Accion":"d20: 10-20","Extras":"critico causa sangrado; en 5 o 6 inflige sangrado","Xp":"5 x kill, 2 por asistencia"},
    {"id":2,"name":"Ezcaramuza","Tier":"1","Velocidad":"1","Vida":"15","Armadura":"0","Daño":"1d6","Rango":"3","Accion":"d20: 10-20","Extras":"ataque variable por distancia","Xp":"5 x kill, 2 por asistencia"},
    {"id":3,"name":"Forajido","Tier":"1","Velocidad":"2","Vida":"30","Armadura":"media","Daño":"1d6","Rango":"2","Accion":"d20: 10-20","Extras":"N/A","Xp":"5 x kill, 2 por asistencia"},
    {"id":4,"name":"Sub-Lider","Tier":"1","Velocidad":"2","Vida":"25","Armadura":"ligera","Daño":"melee 2d6 / rango 1d6","Rango":"1-3","Accion":"melee 5-20 / rango 6-10","Extras":"invoca buff +1 mov +2 daño por 3 turnos","Xp":"15 x kill, 6 por asistencia"},
    {"id":5,"name":"Lider","Tier":"1","Velocidad":"3","Vida":"50","Armadura":"media","Daño":"2d6","Rango":"1","Accion":"d20: 8-20","Extras":"buff aliados, carga, cegar enemigo","Xp":"50 x kill, 15 por asistencia"},
    {"id":6,"name":"Ex convicto","Tier":"2","Velocidad":"3","Vida":"30","Armadura":"media","Daño":"3d6","Rango":"1","Accion":"d10: 5-10","Extras":"ataque libre, sangrado","Xp":"20 x kill, 8 por asistencia"},
    {"id":7,"name":"Caudillo","Tier":"2","Velocidad":"2","Vida":"20","Armadura":"0","Daño":"1d6 splash","Rango":"3","Accion":"d20: 10-20","Extras":"quemadura 4 daño por 3 turnos","Xp":"20 x kill, 8 por asistencia"},
    {"id":8,"name":"Tirador","Tier":"2","Velocidad":"2","Vida":"25","Armadura":"ligera","Daño":"2d6","Rango":"4","Accion":"d20: 8-20","Extras":"ataque libre","Xp":"20 x kill, 8 por asistencia"},
    {"id":9,"name":"Cazador furtivo","Tier":"2","Velocidad":"2","Vida":"30","Armadura":"media","Daño":"2d6 melee/rango","Rango":"2","Accion":"d20: 10-20","Extras":"trampas, cono, invoca perro","Xp":"25 x kill, 12 por asistencia"},
    {"id":10,"name":"Perro de caza","Tier":"1","Velocidad":"4","Vida":"10","Armadura":"0","Daño":"1d6","Rango":"1","Accion":"d20: 12-20","Extras":"inmoviliza enemigo","Xp":"5 x kill, 2 por asistencia"},
    {"id":11,"name":"Merodeador","Tier":"2","Velocidad":"2","Vida":"40","Armadura":"ligera","Daño":"2d6","Rango":"2","Accion":"d20: 10-20","Extras":"teletransporte y jala enemigos","Xp":"25 x kill, 12 por asistencia"},
    {"id":12,"name":"Mano derecha","Tier":"2","Velocidad":"2","Vida":"40","Armadura":"media","Daño":"2d6","Rango":"3","Accion":"d20: 8-20","Extras":"venganza y contraataque","Xp":"50 x kill, 20 por asistencia"},
    {"id":13,"name":"Cabecilla","Tier":"2","Velocidad":"3","Vida":"100","Armadura":"media","Daño":"3d6","Rango":"4","Accion":"d20: 7-20","Extras":"foco de enemigos y venganza","Xp":"100 x kill, 50 por asistencia"},
    {"id":14,"name":"Zombie","Tier":"1","Velocidad":"1","Vida":"30","Armadura":"0","Daño":"1d6","Rango":"1","Accion":"d20: 12-20","Extras":"revive, infeccion, decadencia","Xp":"5 x kill, 2 por asistencia"},
    {"id":15,"name":"Esqueleto","Tier":"1","Velocidad":"2","Vida":"20","Armadura":"0","Daño":"1d6","Rango":"1","Accion":"d20: 12-20","Extras":"revive","Xp":"5 x kill, 2 por asistencia"},
    {"id":16,"name":"Grandullon","Tier":"1","Velocidad":"2","Vida":"50","Armadura":"0","Daño":"2d6","Rango":"1","Accion":"d20: 12-20","Extras":"infeccion y decadencia","Xp":"20 x kill, 8 por asistencia"},
    {"id":17,"name":"Gritona","Tier":"1","Velocidad":"2","Vida":"20","Armadura":"0","Daño":"1d6","Rango":"3","Accion":"d20: 12-20","Extras":"aturde enemigos","Xp":"20 x kill, 8 por asistencia"},
    {"id":18,"name":"Carnicero","Tier":"2","Velocidad":"2","Vida":"70","Armadura":"0","Daño":"3d6","Rango":"1","Accion":"d20: 10-20","Extras":"infeccion fuerte","Xp":"50 x kill, 20 por asistencia"},
    {"id":19,"name":"Escupidora","Tier":"2","Velocidad":"2","Vida":"20","Armadura":"0","Daño":"2d6","Rango":"3","Accion":"d20: 10-20","Extras":"ataque en area","Xp":"30 x kill, 15 por asistencia"},
    {"id":20,"name":"Acechador","Tier":"2","Velocidad":"4","Vida":"20","Armadura":"0","Daño":"2d6","Rango":"1","Accion":"d20: 10-20","Extras":"sigilo y sangrado","Xp":"25 x kill, 12 por asistencia"}
  ],
  efectos: [
    {"id":1,"name":"Sangrado","Daño":"1d4","Duracion":"2","Efecto":"ignora armadura","Interacciones":"se elimina con incendiado o incinerado","Descripcion":"sangrado ligero continuo"},
    {"id":2,"name":"Hemorragia","Daño":"2d6","Duracion":"3","Efecto":"ignora armadura","Interacciones":"se elimina con incendiado o incinerado","Descripcion":"sangrado fuerte continuo"},
    {"id":3,"name":"Veneno","Daño":"1d6","Duracion":"hasta curarse","Efecto":"daño continuo","Interacciones":"se elimina con antidoto","Descripcion":"veneno basico persistente"},
    {"id":4,"name":"Toxina","Daño":"2d6","Duracion":"hasta curarse","Efecto":"daño continuo fuerte","Interacciones":"se elimina con antidoto","Descripcion":"veneno avanzado"},
    {"id":5,"name":"Infeccion","Daño":"2d6","Duracion":"1","Efecto":"daño","Interacciones":"se elimina con pocion o medicina","Descripcion":"infeccion leve"},
    {"id":6,"name":"Necrosis","Daño":"3d6","Duracion":"2","Efecto":"daño fuerte","Interacciones":"se elimina con pocion o medicina","Descripcion":"infeccion avanzada"},
    {"id":7,"name":"Incendiado","Daño":"1d6","Duracion":"2","Efecto":"daño por fuego","Interacciones":"no aplica si esta mojado","Descripcion":"quemadura ligera"},
    {"id":8,"name":"Incinerado","Daño":"2d6","Duracion":"2","Efecto":"daño por fuego fuerte","Interacciones":"no aplica si esta mojado","Descripcion":"quemadura intensa"},
    {"id":9,"name":"Realentizado","Daño":"0","Duracion":"2","Efecto":"reduce velocidad","Interacciones":"ninguna","Descripcion":"movimiento reducido"},
    {"id":10,"name":"Inmovilizado","Daño":"0","Duracion":"1","Efecto":"no puede moverse","Interacciones":"ninguna","Descripcion":"bloqueo total de movimiento"},
    {"id":11,"name":"Estatica","Daño":"1d6","Duracion":"1","Efecto":"daño electrico","Interacciones":"x2 daño si mojado, x1.5 si tiene metal","Descripcion":"carga electrica leve"},
    {"id":12,"name":"Electrificado","Daño":"2d6","Duracion":"2","Efecto":"daño electrico en area","Interacciones":"x2 daño si mojado, propaga estatica","Descripcion":"descarga electrica fuerte"},
    {"id":13,"name":"Heladura","Daño":"1d4","Duracion":"2","Efecto":"ralentiza","Interacciones":"2 acumulaciones causan congelacion","Descripcion":"frio leve"},
    {"id":14,"name":"Congelacion","Daño":"1d6","Duracion":"2","Efecto":"inmoviliza","Interacciones":"proviene de heladura","Descripcion":"congelamiento total"},
    {"id":15,"name":"Anti-healing","Daño":"0","Duracion":"2","Efecto":"reduce curacion","Interacciones":"ninguna","Descripcion":"reduce la curacion a la mitad"},
    {"id":16,"name":"Ceguera","Daño":"0","Duracion":"1","Efecto":"reduce precision","Interacciones":"ninguna","Descripcion":"dificulta ataques"},
    {"id":17,"name":"Stun","Daño":"0","Duracion":"1","Efecto":"pierde turno","Interacciones":"ninguna","Descripcion":"no puede actuar"},
    {"id":18,"name":"Confusion","Daño":"0","Duracion":"2","Efecto":"50/50 atacar aliado","Interacciones":"ninguna","Descripcion":"ataques aleatorios"},
    {"id":19,"name":"Conversion","Daño":"0","Duracion":"combate","Efecto":"ataca aliados","Interacciones":"ninguna","Descripcion":"control total del enemigo"},
    {"id":20,"name":"Mojado","Daño":"0","Duracion":"3","Efecto":"estado de agua","Interacciones":"afecta fuego y electricidad","Descripcion":"objetivo cubierto de agua"},
    {"id":21,"name":"Miedo","Daño":"0","Duracion":"1","Efecto":"huye","Interacciones":"ninguna","Descripcion":"enemigo huye y pierde turno"}
  ],
  items: [
    {"id":1,"name":"Raciones","precio":10,"compra":9,"venta":11,"impuestoImperial":13,"peso":1},
    {"id":2,"name":"Medicinas basicas","precio":20,"compra":17,"venta":22,"impuestoImperial":26,"peso":1},
    {"id":3,"name":"Bienes basicos","precio":20,"compra":17,"venta":22,"impuestoImperial":26,"peso":2},
    {"id":4,"name":"Mercancia de lujo","precio":250,"compra":212,"venta":275,"impuestoImperial":325,"peso":5},
    {"id":5,"name":"Narcoticos","precio":50,"compra":43,"venta":55,"impuestoImperial":-1,"peso":1},
    {"id":6,"name":"Combustible pobre","precio":15,"compra":13,"venta":17,"impuestoImperial":18,"peso":3},
    {"id":7,"name":"Combustible refinado","precio":35,"compra":30,"venta":39,"impuestoImperial":46,"peso":3},
    {"id":8,"name":"Medicinas medianas","precio":50,"compra":43,"venta":55,"impuestoImperial":65,"peso":1},
    {"id":9,"name":"Municion ligera","precio":20,"compra":17,"venta":22,"impuestoImperial":26,"peso":2},
    {"id":10,"name":"Municion mediana","precio":30,"compra":26,"venta":33,"impuestoImperial":39,"peso":3},
    {"id":11,"name":"Municion pesada","precio":50,"compra":43,"venta":55,"impuestoImperial":65,"peso":4}
  ]
};

// Definición de columnas por tipo
export const COLUMNS = {
  enemigos: [
    { key: 'id',        label: '#',          render: v => `<span class="cell-id">#${String(v).padStart(2,'0')}</span>` },
    { key: 'name',      label: 'Nombre',     render: v => `<span class="cell-name">${v}</span>` },
    { key: 'Tier',      label: 'Tier',       render: v => `<span class="badge badge-tier${v}">T${v}</span>` },
    { key: 'Vida',      label: 'Vida',       render: v => v },
    { key: 'Armadura',  label: 'Armadura',   render: v => v === '0' ? '<span style="color:var(--text-dim)">—</span>' : v },
    { key: 'Daño',      label: 'Daño',       render: v => `<span class="badge badge-damage">${v}</span>` },
    { key: 'Velocidad', label: 'Vel.',       render: v => v },
    { key: 'Rango',     label: 'Rango',      render: v => v },
    { key: 'Extras',    label: 'Habilidades',render: v => `<span class="cell-desc">${v}</span>` },
    { key: 'Xp',        label: 'XP',         render: v => v },
  ],
  efectos: [
    { key: 'id',             label: '#',          render: v => `<span class="cell-id">#${String(v).padStart(2,'0')}</span>` },
    { key: 'name',           label: 'Efecto',     render: v => `<span class="cell-name">${v}</span>` },
    { key: 'Daño',           label: 'Daño',       render: v => v === '0' ? '<span style="color:var(--text-dim)">—</span>' : `<span class="badge badge-damage">${v}</span>` },
    { key: 'Duracion',       label: 'Duración',   render: v => `<span class="badge badge-effect">${v}</span>` },
    { key: 'Efecto',         label: 'Efecto',     render: v => v },
    { key: 'Interacciones',  label: 'Interacciones', render: v => `<span class="cell-desc">${v}</span>` },
    { key: 'Descripcion',    label: 'Descripción',render: v => `<span class="cell-desc">${v}</span>` },
  ],
  items: [
    { key: 'id',       label: '#',      render: v => `<span class="cell-id">#${String(v).padStart(2,'0')}</span>` },
    { key: 'name',     label: 'Nombre', render: v => `<span class="cell-name">${v}</span>` },
    { key: 'precio',   label: 'Precio', render: v => `${v} oro` },
    { key: 'peso',     label: 'Peso',   render: v => `${v}` },
  ]
};
