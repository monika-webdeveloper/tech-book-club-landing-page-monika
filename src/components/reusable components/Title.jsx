// import WrapperBase from "../../assets/Wrappers/Title";
import styled from "styled-components";

const Title = styled.h1`
  font-size: ${(props) => props.size || "3.4rem"};
  font-weight: ${(props) => (props.regular ? "6400" : "600")};
  color: ${(props) => props.color || "var(--neutral-900)"};
  line-height: ${(props) => props.height || "130%"};
  text-align: ${(props) => props.align || "left"};
  letter-spacing: ${(props) => props.spacing || "-2px"};
  font-family: ${(props) => props.font || "Martian Mono"};

  @media (min-width: 768px) {
    font-size: ${(props) => props.size || "5rem"};
  }
`;

export default Title;
