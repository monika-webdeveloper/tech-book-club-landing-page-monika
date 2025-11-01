import star from "../../assets/images/icon-star.svg";

const Stars = () => {
  return (
    <div>
      {Array.from({ length: 5 }).map((_, index) => (
        <img
          src={star}
          key={index}
          className='block w-full h-full object-cover'
        />
      ))}
    </div>
  );
};
export default Stars;
