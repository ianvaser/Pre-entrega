const args = process.argv.slice(2);
const operacion = args[0];
const url = 'http://fakestoreapi.com/';

    switch (operacion) {
    case 'GET':
        BuscarProductos(...args);
        break;

    case 'POST':
        //destructuring para obtener los valores de title, price y category desde los argumentos
        const [, , title, price, category] = args;
        const newProduct = {
            title: title,
            price: parseFloat(price),
            category: category
            };

        SubirProducto(newProduct, ...args);
        break;

    case 'DELETE':
        BorrarProductos(...args);
        break;

    }

async function BuscarProductos(operacion,accion) {
  try {
    const response = await fetch(url + accion);
    const products = await response.json();
    console.log(products);
  } catch (error) {
    console.error('Error fetching products:', error);
  }
}

async function SubirProducto( newProduct,operacion,accion) {
    try {
        const response = await fetch(url + accion, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProduct)
        });
        const createdProduct = await response.json();
        console.log('Product created:', createdProduct);
    } catch (error) {
        console.error('Error creating product:', error);
    }
}

async function BorrarProductos(operacion,accion) {
    try {
        const response = await fetch(url + accion, {
            method: 'DELETE'
        });
        const result = await response.json();
        console.log('Product deleted:', result);
    } catch (error) {
        console.error('Error deleting product:', error);
    }   
}

