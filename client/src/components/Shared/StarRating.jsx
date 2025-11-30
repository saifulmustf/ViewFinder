import { FaStar } from 'react-icons/fa';

const StarRating = ({ rating, setRating, disabled = false }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <label key={index}>
            <input 
              type="radio" 
              name="rating" 
              className="hidden" 
              value={ratingValue} 
              onClick={() => !disabled && setRating(ratingValue)}
            />
            <FaStar 
              className={`cursor-pointer transition-colors ${
                ratingValue <= rating ? "text-yellow-400" : "text-gray-600"
              }`} 
              size={24}
            />
          </label>
        );
      })}
    </div>
  );
};

export default StarRating;