import Wrapper from "../../assets/Wrappers/MainContainerOne";
// images
import logo from "../../assets/images/logo.svg";
import arrowDown from "../../assets/images/icon-arrow-down.svg";
import heroDesktop from "../../assets/images/image-hero-desktop.webp";
import heroTablet from "../../assets/images/image-hero-tablet.webp";
import heroMobile from "../../assets/images/image-hero-mobile.webp";
// reusable components
import { Button } from "../../assets/Wrappers/Button";
import ComponentTotalTestimonial from "../reusable components/ComponentTotalTestimonial";
import Title from "../reusable components/Title";

const MainContainerOne = () => {
  return (
    <Wrapper>
      {/* NAVBAR */}
      <nav className='navbar'>
        <img src={logo} alt='logo' />
      </nav>
      {/* GRID */}
      <div className='grid'>
        {/* CONTENT CONTAINER */}
        <div className='content-container'>
          {/* TEXT CONTAINER */}
          <div className='text-container'>
            {/* MAIN HEADING */}
            <div className='main-heading'>
              <Title>Join the ultimate tech book club</Title>
            </div>
            {/* DESCRIPTION */}
            <p className='description'>
              Turn your reading time into learning time with fellow tech
              enthusiasts. Get curated recommendations, join vibrant
              discussions, and level up your skills one chapter at a time.
            </p>
          </div>
          {/* CALL TO ACTION CONTAINER */}
          <div className='call-to-action-container'>
            {/* PRIMARY BTN */}
            <div>
              <Button>
                REVIEW MEMBERSHIP OPTIONS <img src={arrowDown} />
              </Button>
            </div>
          </div>
          {/* COMPONENT TOTAL TESTIMONIAL */}
          <div>
            <ComponentTotalTestimonial />
          </div>
        </div>
        {/* HERO IMAGE */}
        <picture className='hero-image'>
          <source media='(min-width: 1200px)' srcSet={heroDesktop} />
          <source media='(min-width: 768px)' srcSet={heroTablet} />
          <img src={heroMobile} alt='hero image' />
        </picture>
      </div>
    </Wrapper>
  );
};
export default MainContainerOne;
