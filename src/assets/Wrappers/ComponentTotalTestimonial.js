import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  column-gap: var(--spacing-12);
  align-content: space-between;

  div.testimonials-images {
    width: 11rem;
    height: auto;
    align-self: center;
    img {
      width: 100%;
      height: 100%;
    }
  }

  div.rating-container {
    display: flex;
    flex-direction: column;
    row-gap: 0.4rem;

    p {
      font-size: var(--font-14);
      line-height: 120%;
      letter-spacing: -1px;
      font-weight: 400;
      color: ${(props) => props.color || "var(--neutral-700)"};
    }
  }
`;

export default Wrapper;
