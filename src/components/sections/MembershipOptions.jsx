import Wrapper from "../../assets/Wrappers/MembershipOptions";
import Title from "../reusable components/Title";
import { Button } from "../../assets/Wrappers/Button";
import iconCheck from "../../assets/images/icon-check.svg";
import cardData from "../../assets/data/cardData";

const MembershipOptions = () => {
  return (
    <Wrapper>
      {/* TITLE */}
      <div className='title-container'>
        <Title>Membership options</Title>
      </div>
      {/* OPTIONS CONTAINER */}
      <div className='options-container'>
        {cardData.map((card, index) => {
          return (
            <article
              key={card.title}
              className={`option-card ${
                index === 1 && "new-background bigger-card"
              } ${index === 2 && "card-start"}`}
            >
              {/* OPTION DETAILS */}
              <div className='option-details'>
                <h4 className='option-name'>{card.title}</h4>
                {/* PRICE CONTAINER */}
                <div className='price-container'>
                  <h3>
                    {card.price}
                    <span>{card.date}</span>
                  </h3>
                </div>
              </div>
              <div className='divider'></div>
              {/* FEATURES CONTAINER */}
              <div className='features-container'>
                {/* FEATURE ITEM */}
                <div className='feature-item'>
                  <img src={iconCheck} alt='' />
                  <p>{card.description1}</p>
                </div>
                <div className='feature-item'>
                  <img src={iconCheck} alt='' />
                  <p>{card.description2}</p>
                </div>
              </div>
              <Button>{card.buttonText}</Button>
            </article>
          );
        })}
      </div>
    </Wrapper>
  );
};
export default MembershipOptions;
