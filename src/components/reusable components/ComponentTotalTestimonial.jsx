import Wrapper from "../../assets/Wrappers/ComponentTotalTestimonial";
import avatars from "../../assets/images/image-avatars.webp";
import Stars from "./Stars";

const ComponentTotalTestimonial = ({ color }) => {
  return (
    <Wrapper color={color}>
      {/* TESTIMONIALS IMAGES */}
      <div className='testimonials-images'>
        <img src={avatars} alt='avatars' />
      </div>
      {/* RATING CONTAINER */}
      <div className='rating-container'>
        {/* STARS CONTAINER */}
        <div>
          <Stars />
        </div>
        {/* TESTIMONIAL TEXT */}
        <p>200+ developers joined already</p>
      </div>
    </Wrapper>
  );
};
export default ComponentTotalTestimonial;
