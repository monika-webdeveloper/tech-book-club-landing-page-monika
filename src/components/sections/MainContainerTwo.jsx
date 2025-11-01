import Title from "../reusable components/Title";

import data from "../../assets/data/featureItems";
import Wrapper from "../../assets/Wrappers/MainContainerTwo";
// images
import readTogetherMobile from "../../assets/images/image-read-together-mobile.webp";
import readTogetherTablet from "../../assets/images/image-read-together-tablet.webp";
import readTogetherDesktop from "../../assets/images/image-read-together-desktop.webp";

const MainContainerTwo = () => {
  return (
    <Wrapper>
      {/* TEXT CONTAINER */}
      <div className='text-container'>
        <div className='title'>
          <Title>Read together, grow together</Title>
        </div>
        {/* FEATURES LIST */}
        <ul className='features-list'>
          {data.map((item) => {
            return (
              <li key={item.text} className='feature-item'>
                <img src={item.icon} className='w-7 h-7 block' />
                <p className=''>{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>

      {/* HERO IMAGE */}
      <picture className='hero-image'>
        <source media='(min-width: 1200px)' srcSet={readTogetherDesktop} />
        <source media='(min-width: 768px)' srcSet={readTogetherTablet} />
        <img src={readTogetherMobile} alt='hero image' />
      </picture>
    </Wrapper>
  );
};
export default MainContainerTwo;
