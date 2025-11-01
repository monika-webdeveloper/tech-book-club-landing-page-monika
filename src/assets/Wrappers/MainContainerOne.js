import styled from "styled-components";
import { paragraphMixin } from "../../styles/mixins/paragraphMixin";

const Wrapper = styled.section`
  /* MAIN CONTAINER ONE */
  padding: var(--spacing-24) var(--spacing-16) var(--spacing-80)
    var(--spacing-16);
  display: flex;
  flex-direction: column;
  row-gap: var(--spacing-48);
  background-color: var(--neutral-100);
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    background-image: url("/src/assets/images/pattern-light-bg.svg");
    width: 100%;
    height: 82rem;
    top: 0;
    left: 0;
    right: 0;
  }
  &::before {
    content: "";
    position: absolute;
    background: url("/src/assets/images/pattern-glow.svg");
    bottom: 0;
    right: 0;
    display: none;
    width: 68.4rem;
    height: 68.4rem;
  }

  /* navbar */
  .navbar {
    img {
      width: 18.986rem;
      height: 3.6rem;
    }
  }

  /* grid */
  .grid {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-64);
  }

  /* content container  */
  div.content-container {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-32);
  }

  /* text container  */
  div.text-container {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-24);

    h1 {
      font-weight: 800;
      font-size: var(--font-38);
      line-height: 120%;
      letter-spacing: -2px;
      background: linear-gradient(107deg, #ff9a60 -11.37%, #062630 61.84%);
      background-clip: text;
      color: transparent;
    }

    p {
      ${paragraphMixin("2rem", "400", "-0.3px")}
    }
  }

  div.call-to-action-container {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-20);
  }

  /* HERO IMAGE */

  picture.hero-image {
    width: 100%;
    max-width: 100%;
    min-height: 38.492rem;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      border-radius: 1rem;
      object-fit: cover;
      object-position: center;
      max-width: 100%;
      max-height: 100%;
    }
  }

  /* ============= MEDIA QUERY  - TABLET =============== */

  @media (min-width: 768px) {
    /* MAIN CONTAINER ONE */
    padding: var(--spacing-32) var(--spacing-32) var(--spacing-80)
      var(--spacing-32);
    row-gap: var(--spacing-64);

    &::before {
      display: block;
    }

    div.text-container {
      h1 {
        font-size: var(--font-62);
        max-width: 70rem;
      }
      p {
        ${paragraphMixin("2rem", "400", "-0.8px")}
        max-width: 65rem;
      }
    }

    /* HERO IMAGE */

    picture.hero-image {
      min-width: 34.3rem;
      max-height: 79.004rem;
      width: 100%;
      max-width: 100%;
      overflow: hidden;
      img {
        border-radius: 1.43rem;
      }
    }
  }
  /* ======================================================== */
  /* =============   MEDIA QUERY - DESKTOP   ============== */
  /* ======================================================= */

  @media (min-width: 1200px) {
    /* MAIN CONTAINER ONE */
    padding: var(--spacing-32) var(--spacing-135) var(--spacing-80)
      var(--spacing-135);
    row-gap: var(--spacing-80);

    /* grid */
    .grid {
      display: flex;
      flex-direction: row;
      gap: var(--spacing-64);
    }

    /* HERO IMAGE */
    picture.hero-image {
      width: 54rem;
      min-width: 54rem;
      height: 60.8rem;
      justify-content: flex-start;
      align-items: flex-start;
      align-self: flex-start;
      img {
        border-radius: 16px;
        width: 100%;
        height: 100%;
        z-index: 2;
      }
    }

    /* CONTENT CONTAINER  */
    div.content-container {
      display: flex;
      justify-content: center;
    }

    div.text-container {
      h1 {
        font-size: var(--font-62);
        max-width: 70rem;
      }
      p {
        ${paragraphMixin("2rem", "400", "-0.8px")}
        max-width: 57rem;
      }
    }
  }
`;

export default Wrapper;
