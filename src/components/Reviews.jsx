import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';

const reviews = [
  {
    id: 1,
    name: 'Alice Johnson',
    rating: 5,
    comment: 'Amazing service and fast delivery! Highly recommend this store.',
    avatar: 'https://i.pravatar.cc/100?img=1',
  },
  {
    id: 2,
    name: 'Mark Smith',
    rating: 4,
    comment: 'Good quality products and friendly customer support.',
    avatar: 'https://i.pravatar.cc/100?img=2',
  },
  {
    id: 3,
    name: 'Sophie Lee',
    rating: 5,
    comment: 'I love the variety of gadgets available here. Great prices too!',
    avatar: 'https://i.pravatar.cc/100?img=3',
  },
  {
    id: 4,
    name: 'David Brown',
    rating: 5,
    comment: 'Fantastic service and great product selection!',
    avatar: 'https://i.pravatar.cc/100?img=4',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex justify-center mb-2">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.98a1 1 0 00.95.69h4.184c.969 0 1.371 1.24.588 1.81l-3.39 2.46a1 1 0 00-.364 1.118l1.286 3.981c.3.92-.755 1.688-1.54 1.118l-3.39-2.46a1 1 0 00-1.175 0l-3.39 2.46c-.784.57-1.838-.197-1.54-1.118l1.286-3.98a1 1 0 00-.364-1.118L2.04 9.407c-.783-.57-.38-1.81.588-1.81h4.184a1 1 0 00.95-.69l1.286-3.98z" />
        </svg>
      ))}
    </div>
  );
}

const Reviews = () => {
  return (
    <section className="bg-gradient-to-r from-gray-100 via-white to-gray-100 py-20 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map(({ id, name, rating, comment, avatar }) => (
            <SwiperSlide key={id}>
              <div className="bg-white shadow-md rounded-lg p-6 mx-2 text-center hover:shadow-lg transition">
                <img src={avatar} alt={name} className="w-16 h-16 rounded-full mx-auto mb-4" />
                <h3 className="text-lg font-semibold">{name}</h3>
                <StarRating rating={rating} />
                <p className="text-gray-600 mt-2">{comment}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center mt-10">
          <button className="px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-full transition">
            See More Reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
