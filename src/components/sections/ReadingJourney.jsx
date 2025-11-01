import Wrapper from "../../assets/Wrappers/ReadingJourney";
import data from "../../assets/data/step";
import arrow from "../../assets/images/pattern-arrow.svg";
import Title from "../reusable components/Title";

const ReadingJourney = () => {
  return (
    <Wrapper>
      <div className='title'>
        <Title>Your tech reading journey</Title>
      </div>
      {/* STEP CONTAINER */}
      <ul className='step-container'>
        {/* ARROW CONTAINER */}
        <div className='arrow-container'>
          <img src={arrow} alt='' />
          <img src={arrow} alt='' />
          <img src={arrow} alt='' />
        </div>
        {data.map((item) => {
          return (
            <li key={item.id} className='step'>
              <span className='step-number'>{item.id}</span>
              <p className='step-desc'>{item.text}</p>
            </li>
          );
        })}
      </ul>
    </Wrapper>
  );
};
export default ReadingJourney;
