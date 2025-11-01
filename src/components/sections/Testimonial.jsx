import Wrapper from "../../assets/Wrappers/Testimonial";
// reusable components
import Stars from "../reusable components/Stars";

const Testimonial = () => {
  return (
    <Wrapper>
      {/* RATING CONTAINER */}
      <div className='rating-container'>
        <Stars />
      </div>
      {/* TESTIMONIAL CONTENT */}
      <div className='testimonial-content'>
        <p className='testimonial-text'>
          "This book club transformed my technical reading from a solitary
          activity into an enriching community experience. The discussions are
          gold!"
        </p>
        <p className='author-info'>Sarah Chen, Software Architect</p>
      </div>
    </Wrapper>
  );
};
export default Testimonial;
