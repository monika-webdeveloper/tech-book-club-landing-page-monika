import Wrapper from "../../assets/Wrappers/MainContainerThree";
// images
import notAverageMobile from "../../assets/images/image-not-average-mobile.webp";
import notAverageTablet from "../../assets/images/image-not-average-tablet.webp";
import notAverageDesktop from "../../assets/images/image-not-average-desktop.webp";
import circle from "../../assets/images/pattern-circle.png";
// reusable components
import Title from "../reusable components/Title";

const MainContainerThree = () => {
  return (
    <Wrapper>
      {/* TEXT CONTAINER */}
      <div className='text-container'>
        <div className='title'>
          <Title>
            Not your average book{" "}
            <span className='circle-text'>
              club
              <img src={circle} alt='circle' className='circle' />
            </span>
          </Title>
        </div>
        <p className='description'>
          Connect with a community that speaks your language - from Python to
          Type Script and everything in between. Our discussions blend technical
          depth with practical applications.
        </p>
      </div>
      {/* HERO IMAGE */}
      <picture className='hero-image'>
        <source media='(min-width: 1200px)' srcSet={notAverageDesktop} />
        <source media='(min-width: 768px)' srcSet={notAverageTablet} />
        <img src={notAverageMobile} alt='hero image' />
      </picture>
    </Wrapper>
  );
};
export default MainContainerThree;
