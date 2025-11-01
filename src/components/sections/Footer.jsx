import Wrapper from "../../assets/Wrappers/Footer";
import Title from "../reusable components/Title";
import ComponentTotalTestimonial from "../reusable components/ComponentTotalTestimonial";
import { BlackButton } from "../../assets/Wrappers/BlackButton";
// IMAGES
import arrowUp from "../../assets/images/icon-arrow-up.svg";
import linkedin from "../../assets/images/logo-linkedin.svg";
import bluesky from "../../assets/images/logo-bluesky.svg";

const Footer = () => {
  return (
    <Wrapper>
      {/* MAIN CONTENT CONTAINER */}
      <div className='main-content-container '>
        <div className='main-heading'>
          <Title color='#faf5f3' align='center'>
            Ready to debug your reading list?
          </Title>
        </div>
        {/* CALL TO ACTION COMPONENT */}
        <div className='call-to-action'>
          <BlackButton size='true'>
            REVIEW MEMBERSHIP OPTIONS <img src={arrowUp} />
          </BlackButton>
          <ComponentTotalTestimonial color='var(--neutral-0)' />
        </div>
      </div>
      {/* FOOTER CONTENT */}
      <div className='footer-content'>
        <p className='footer-text'>&copy; 2024 - Tech Book Club</p>
        {/* SOCIAL MEDIA ICON CONTAINER */}
        <div className='social-media-icon-container'>
          <img src={bluesky} alt='bluesky icon' className='bluesky' />
          <img src={linkedin} alt='linkedin icon' className='linkedin' />
        </div>
      </div>
    </Wrapper>
  );
};
export default Footer;
