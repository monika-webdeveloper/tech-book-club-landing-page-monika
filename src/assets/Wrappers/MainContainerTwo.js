import styled from "styled-components";
import { paragraphMixin } from "../../styles/mixins/paragraphMixin";

const Wrapper = styled.section`
  /* MAIN CONTAINER TWO */
  padding: 0 var(--spacing-16);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-40);

  /* TEXT CONTAINER */
  div.text-container {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-24);
  }

  /* FEATURES LIST */
  ul.features-list {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-16);
  }

  li.feature-item {
    display: flex;
    align-items: center;
    column-gap: var(--spacing-14);
    img {
      width: 2.8rem;
      height: 2.8rem;
      color: var(--neutral-700);
    }
    p {
      ${paragraphMixin("2rem", "400", "-0.5px")}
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
  /* ======================================== */
  /* ============= MEDIA QUERY TABLET =============== */
  /* ======================================== */

  @media (min-width: 768px) {
    /* MAIN CONTAINER TWO */
    padding: 0 var(--spacing-32);

    /* TEXT CONTAINER */
    div.text-container {
      row-gap: var(--spacing-34);
    }

    div.title {
      max-width: 62rem;
    }

    /* FEATURES LIST */
    ul.features-list {
      row-gap: var(--spacing-24);
    }

    /* HERO IMAGE */
    picture.hero-image {
      img {
        border-radius: 2.514rem;
      }
    }
  }

  /* ======================================== */
  /* ============= MEDIA QUERY DESKTOP =============== */
  /* ======================================== */

  @media (min-width: 1200px) {
    /* MAIN CONTAINER TWO */
    padding: 0 var(--spacing-135);
    flex-direction: row;
    gap: var(--spacing-80);

    /* TEXT CONTAINER */
    div.text-container {
      justify-content: center;
      order: 2;
    }

    /* FEATURES LIST */
    ul.features-list {
      row-gap: var(--spacing-24);
      /* max-width: 42rem; */
    }

    picture.hero-image {
      max-width: 56rem;
      min-height: 52rem;
      justify-content: center;
      align-items: center;
    }
  }
`;

export default Wrapper;
