
import { useParams } from 'react-router-dom';

function Order() {
  const { product } = useParams();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">
        Order Form: {product}
      </h1>
    </div>
  );
}

export default Order;
