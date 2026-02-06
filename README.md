# Script de guardado y reportes

Este proyecto contiene un script de Google Apps Script que permite:

1. Guardar objetos con datos básicos en una hoja de cálculo.
2. Generar un reporte con totales por categoría.

## Uso rápido

1. Crea un proyecto de Apps Script y copia el contenido de `Code.gs`.
2. Ejecuta `addSampleData()` para cargar datos de ejemplo.
3. Ejecuta `generateReport()` para generar el reporte en la hoja `Report`.

## Funciones principales

- `saveItem(item)`: guarda un objeto en la hoja `Data`.
- `generateReport()`: calcula totales y genera la hoja `Report`.
- `addSampleData()`: agrega datos de ejemplo para pruebas rápidas.

## Formato del objeto

```js
{
  name: 'Teclado',
  quantity: 2,
  price: 25.5,
  category: 'Accesorios'
}
```
