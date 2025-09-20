const products = [
    { title: 'Cabbage', isFruit: false, id: 1 },
    { title: 'Garlic', isFruit: false, id: 2 },
    { title: 'Apple', isFruit: true, id: 3 },
  ];
function List() {
  const listItems = products.map(product =>
    <li key={product.id}
    style = {{color : product.isFruit ? 'red' : 'green'}}>
      {product.title}
    </li>
  );
  return (
    <section>
      <h1>Products</h1>
      <ol>{listItems}</ol>
    </section>
  );
}

export { List };