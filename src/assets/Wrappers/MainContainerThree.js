import styled from "styled-components";
import { paragraphMixin } from "../../styles/mixins/paragraphMixin";

const Wrapper = styled.section`
  /* MAIN CONTAINER THREE */
  padding: 0 var(--spacing-16);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-40);

  /* TEXT CONTAINER */

  div.text-container {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-24);
    p.description {
      ${paragraphMixin("2rem", "600", "-0.5px")}
    }
  }

  /* TITLE */
  div.title {
    font-size: var(--font-34);
    font-weight: 600;
    line-height: 130%;
    letter-spacing: -2%;
    span.circle-text {
      position: relative;
    }
    img.circle {
      position: absolute;
      width: 4.6rem;
      height: 10.8rem;
      transform: rotate(-290deg);
      bottom: -3rem;
      left: 2.5rem;
    }
  }

  /* HERO IMAGE */

  picture.hero-image {
    width: 100%;
    max-width: 70.4rem;
    min-width: 34.3rem;
    height: auto;
    max-height: 65.371rem;
    min-height: 31.85rem;
    overflow: hidden;
    display: flex;
    align-self: center;
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 1rem;
    }
  }

  /* ================================================== */
  /* ============= MEDIA QUERY TABLET =============== */
  /* ================================================= */

  @media (min-width: 768px) {
    /* MAIN CONTAINER THREE */
    padding: 0 var(--spacing-32);
    position: relative;

    /* TITLE */
    div.title {
      max-width: 61rem;
      img.circle {
        width: 6.8rem;
        height: 15.89rem;
        bottom: -5rem;
        left: 3rem;
      }
    }

    picture.hero-image {
      position: relative;
      img {
        border-radius: 2.514rem;
      }

      &::after {
        content: "";
        position: absolute;
        background-image: url("/src/assets/images/logos-tech.svg");
        width: 11.956rem;
        height: 13.8rem;
        bottom: 5rem;
        right: 8rem;
      }
    }
  }

  /* ======================================== */
  /* ============= MEDIA QUERY DESKTOP =============== */
  /* ======================================== */

  @media (min-width: 1200px) {
    /* MAIN CONTAINER THREE */
    padding: 0 var(--spacing-135);
    flex-direction: row;
    gap: var(--spacing-80);
    position: relative;

    div.text-container {
      display: flex;
      flex-direction: column;
      row-gap: var(--spacing-24);
      justify-content: center;
      z-index: 2;
      p.description {
        ${paragraphMixin("2rem", "600", "-0.5px")}
        max-width: 53rem;
      }
    }

    h2.title {
      font-size: var(--font-50);
      letter-spacing: -2px;
      img.circle {
        width: 6.8rem;
        height: 15.89rem;
        bottom: -5rem;
        left: 3rem;
      }
    }

    picture.hero-image {
      max-width: 56rem;
      min-height: 52rem;
      justify-content: center;
      align-items: center;
      overflow: visible;

      &::after {
        content: "";
        position: absolute;
        background-image: url("/src/assets/images/logos-tech.svg");
        width: 11.956rem;
        height: 13.8rem;
        bottom: 2rem;
        left: -8rem;
      }
    }
  }
`;

export default Wrapper;
