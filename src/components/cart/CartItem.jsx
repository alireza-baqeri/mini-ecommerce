import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { formatCurrency } from "../../utils/formatCurrency";

function CartItem({ item, dispatch }) {
  return (
    <article className="grid grid-cols-[80px_1fr] gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[90px_1fr_auto]">
      <img
        src={item.image}
        alt={item.title}
        className="h-20 w-20 rounded-md object-contain"
        onError={(e) => {
          e.currentTarget.src = "https://placehold.co/300x300?text=No+Image";
        }}
      />

      <div className="space-y-2">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">
          {item.title}
        </h3>
        <p className="text-sm text-slate-500">{formatCurrency(item.price)} each</p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => dispatch({ type: "DECREASE_QTY", payload: item.id })}
            className="rounded-md border border-slate-300 p-2 text-slate-700 transition hover:border-slate-400"
            aria-label={`Decrease quantity for ${item.title}`}
          >
            <FiMinus />
          </button>

          <span className="min-w-8 text-center text-sm font-semibold">{item.quantity}</span>

          <button
            type="button"
            onClick={() => dispatch({ type: "INCREASE_QTY", payload: item.id })}
            className="rounded-md border border-slate-300 p-2 text-slate-700 transition hover:border-slate-400"
            aria-label={`Increase quantity for ${item.title}`}
          >
            <FiPlus />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:justify-center">
        <p className="text-sm font-bold text-slate-900">
          {formatCurrency(item.price * item.quantity)}
        </p>

        <button
          type="button"
          onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}
          className="rounded-md p-2 text-red-600 transition hover:bg-red-50"
          aria-label={`Remove ${item.title} from cart`}
        >
          <FiTrash2 />
        </button>
      </div>
    </article>
  );
}

export default CartItem;
