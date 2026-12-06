garantiasNewells.sort((a,b) => a.codigo.localeCompare(b.codigo))

garantiasNewells = garantiasNewells.filter(garantia => garantia.estado !== 'Entregado')

const containerNewells = document.querySelector('.containerNewells')
const titulo_sin_revisar = document.querySelector('.titulo-sin-revisar')
const titulo_para_reparar = document.querySelector('.titulo-para-reparar')

titulo_sin_revisar.innerHTML = `*${ garantiasSinRevisar.length } garantías sin revisar*`.toUpperCase()
titulo_para_reparar.innerHTML = `*${ garantiasExitoPitalito.length } garantías para reparar*`.toUpperCase()

let htmlNewells = ''

htmlNewells += `
<table>
    <thead>
        <tr>
            <th scope="col">Interno</th>
            <th scope="col">Código</th>
            <th scope="col">Fecha</th>
            <th scope="col">Estado</th>
            <th scope="col">Lugar</th>
            <th scope="col"></th>
        </tr>
    </thead>
    <tbody>`

garantiasNewells.forEach((garantia, index) => {
    htmlNewells += `
                <tr>
                <td>${ index + 1 } - ${ garantia.interno }</td>
                    <th scope="row">${ garantia.codigo }</th>
                    <td>${ garantia.fecha }</td>
                    <td>${ garantia.estado }</td>
                    <td>${ garantia.lugarDeCompra }</td>
                    <td>${ garantia.observaciones }</td>
                </tr>
    `
})

htmlNewells += `
            </tbody>
        </table>
`

containerNewells.innerHTML = htmlNewells

// redelec

garantiasRedelec.sort((a,b) => a.codigo.localeCompare(b.codigo))

garantiasRedelec = garantiasRedelec.filter(garantia => garantia.estado !== 'Entregado')

const containerRedelec = document.querySelector('.containerRedelec')

let htmlRedelec = '<hr>'

htmlRedelec += `
<table>
    <thead>
        <tr>
        <th scope="col">Interno</th>
            <th scope="col">Código</th>
            <th scope="col">Fecha</th>
            <th scope="col">Estado</th>
            <th scope="col">Cliente</th>
            <th scope="col">Identificación</th>
            <th scope="col">Producto</th>
            <th scope="col">Almacen</th>
        </tr>
    </thead>
    <tbody>`

garantiasRedelec.forEach((garantia) => {
    htmlRedelec += `
                <tr>
    <td>${ garantia.interno }</td>
                    <th scope="row">${ garantia.codigo }</th>
                    <td>${ garantia.fecha }</td>
                    <td>${ garantia.estado }</td>
                    <td>${ garantia.cliente }</td>
                    <td>${ garantia.clienteId }</td>
                    <td>${ garantia.producto }</td>
                    <td>${ garantia.almacen }</td>
                </tr>
    `
})

htmlRedelec += `
            </tbody>
        </table>
`

containerRedelec.innerHTML = htmlRedelec

// Universal

garantiasUniversal.sort((a,b) => {
    // return a.fecha.localeCompare(b.fecha)
    let numberA = a.codigo.split('-')[1] * 1
    let numberB = b.codigo.split('-')[1] * 1

    return numberA - numberB
})

garantiasUniversal = garantiasUniversal.filter(garantia => garantia.estado !== 'Entregado')

const containerUniversal = document.querySelector('.containerUniversal')

let htmlUniversal = '<hr>'

htmlUniversal += `
<table>
    <thead>
        <tr>
        <th scope="col">Interno</th>
            <th scope="col">Código</th>
            <th scope="col">Fecha</th>
            <th scope="col">Estado</th>
            <th scope="col">Tipo</th>
            <th scope="col">cliente</th>
            <th scope="col">Producto</th>
            <th scope="col">Referencia</th>
            <th scope="col">Falla</th>
            <th scope="col">S2</th>
        </tr>
    </thead>
    <tbody>`

garantiasUniversal.forEach((garantia, index) => {
    htmlUniversal += `
                <tr>
                <td>${index + 1} - ${ garantia.interno }</td>
                    <th scope="row">${ garantia.codigo }</th>
                    <td>${ garantia.fecha }</td>
                    <td>${ garantia.estado }</td>
                    <td>${ garantia.tipo }</td>
                    <td>${ garantia.clienteId }</td>
                    <td>${ garantia.producto }</td>
                    <td>${ garantia.referencia }</td>
                    <td>${ garantia.falla }</td>
                    <td>${ garantia.s2 }</td>
                </tr>
    `
})

htmlUniversal += `
            </tbody>
        </table>
`

containerUniversal.innerHTML = htmlUniversal


const containerParaReparar = document.querySelector('.containerGarantiasSinRevisar')

let htmlContainerGarantiasSinRevisar = '<hr><p>'

// 

garantiasSinRevisar.forEach((servicio, index) => {
    htmlContainerGarantiasSinRevisar += `
        <br>${ index + 1 } - ${servicio.fechaDeIngreso} - ${ servicio.horaDeIngreso } - *${ servicio.codigo }* - ${ servicio.tipoDeServicio } - ${ servicio.producto } - Falla: ${ servicio.falla } - Lugar de Compra: ${ servicio.lugarDeCompra } - Referencia: ${ servicio.referencia } ${ servicio.observaciones.length > 0 ? '- Observaciones: ' + servicio.observaciones.map(item => `${item.fecha}-${item.descripcion}`).join(', ') : ''}<br>
    `
})

htmlContainerGarantiasSinRevisar += '</p>'

containerParaReparar.innerHTML = htmlContainerGarantiasSinRevisar


const containerGarantiasExitoPitalito = document.querySelector('.containerGarantiasExitoPitalito')

let htmlContainerGarantiasExitoPitalito = '<hr><p>'

// 

garantiasExitoPitalito.forEach((garantia, index) => {
    htmlContainerGarantiasExitoPitalito += `
        <br>${ index + 1 } - ${ garantia }<br>
    `
})

htmlContainerGarantiasExitoPitalito += '</p>'

containerGarantiasExitoPitalito.innerHTML = htmlContainerGarantiasExitoPitalito