import Footer from "./components/sections/Footer";
import MainContainerOne from "./components/sections/MainContainerOne";
import MainContainerTwo from "./components/sections/MainContainerTwo";
import MainContainerThree from "./components/sections/MainContainerThree";
import MembershipOptions from "./components/sections/MembershipOptions";
import ReadingJourney from "./components/sections/ReadingJourney";
import Testimonial from "./components/sections/Testimonial";
import styled from "styled-components";

function App() {
  return (
    <Wrapper>
      <MainContainerOne />
      <MainContainerTwo />
      <MainContainerThree />
      <ReadingJourney />
      <MembershipOptions />
      <Testimonial />
      <Footer />
    </Wrapper>
  );
}

export default App;

const Wrapper = styled.div`
  /* width: clamp(37.5rem, 100vw, 144rem); */
  width: clamp(37.5rem, 100vw, 160rem);
  display: flex;
  flex-direction: column;
  row-gap: var(--spacing-64);
  height: auto;

  @media (min-width: 768px) {
    row-gap: var(--spacing-80);
  }

  @media (min-width: 1440px) {
    row-gap: var(--spacing-120);
  }
`;
