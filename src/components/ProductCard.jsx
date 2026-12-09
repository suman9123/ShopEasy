
const ProductCard = ({ item }) => {
  const {
    id,
    thumbnail,
    title,
    category,
    description,
    price,
    discountPercentage,
    rating,
  } = item;

  const discountedPrice = (
    price - (price * discountPercentage) / 100
  ).toFixed(2);

  return (
    <div
      key={id}
      className="group relative bg-white rounded-2xl
      overflow-hidden border border-gray-200
      shadow-sm hover:shadow-xl transition-all
      duration-300 hover:-translate-y-1"
    >

      {/* Image Section */}
      <div className="relative bg-gray-50 h-56 p-5">

        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-contain
          group-hover:scale-110 transition duration-500"
        />

        {/* Discount Badge */}
        <span className="absolute top-3 left-3
          bg-red-500 text-white text-xs font-bold
          px-3 py-1 rounded-full">
          {Math.round(discountPercentage)}% OFF
        </span>

        {/* Wishlist Button */}
        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 bg-white
          p-2.5 rounded-full shadow-md
          hover:bg-red-50 hover:text-red-500
          transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
            />
          </svg>
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Category */}
        <p className="text-xs font-semibold uppercase
          tracking-wider text-blue-600 mb-2">
          {category}
        </p>

        {/* Title */}
        <h2 className="text-lg font-bold text-gray-800
          line-clamp-1 group-hover:text-blue-600
          transition">
          {title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 mt-2
          leading-relaxed line-clamp-2 min-h-10">
          {description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">
          <div className="flex items-center text-yellow-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4"
            >
              <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 0 0-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.363-1.118l-2.8-2.034c-.784-.57-.382-1.81.587-1.81h3.462a1 1 0 0 0 .951-.69l1.07-3.292Z"
              />
            </svg>
          </div>

          <span className="text-sm font-semibold text-gray-700">
            {rating}
          </span>

          <span className="text-xs text-gray-400">
            Customer Rating
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-4">

          <span className="text-2xl font-bold text-gray-900">
            ${discountedPrice}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ${price}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          className="w-full mt-5 bg-gray-900 text-white
          py-3 rounded-xl font-semibold
          flex items-center justify-center gap-2
          hover:bg-blue-600 active:scale-95
          transition duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"
            />
            <circle cx="10" cy="21" r="1" />
            <circle cx="18" cy="21" r="1" />
          </svg>

          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;
