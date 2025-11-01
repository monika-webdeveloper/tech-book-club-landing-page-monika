import styled from "styled-components";

const Wrapper = styled.footer`
  padding: var(--spacing-48) var(--spacing-16) 0 var(--spacing-16);
  display: flex;
  flex-direction: column;
  row-gap: var(--spacing-64);
  position: relative;
  background-color: var(--neutral-900);
  border-top-right-radius: 0.8rem;
  border-top-left-radius: 0.8rem;

  &::after {
    content: "";
    position: absolute;
    background-image: url("/src/assets/images/pattern-dark-bg.svg");
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }

  div.main-content-container {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-40);
  }

  div.call-to-action {
    display: flex;
    flex-direction: column;
    align-items: center;
    row-gap: var(--spacing-24);
  }

  div.footer-content {
    display: flex;
    flex-direction: column;
    padding: var(--spacing-24) var(--spacing-32);
    row-gap: var(--spacing-16);
    box-shadow: inset 0 1px 0 var(--neutral-700);

    p.footer-text {
      font-size: var(--font-14);
      font-weight: 400;
      line-height: 120%;
      letter-spacing: -1px;
      color: var(--neutral-0);
      text-align: center;
    }
  }

  div.social-media-icon-container {
    display: flex;
    gap: var(--spacing-24);
    justify-content: center;

    img {
      width: 2.2rem;
      height: 2.2rem;
      display: block;
    }
  }

  /* ======================================== */
  /* ============= MEDIA QUERY TABLET =============== */
  /* ======================================== */

  @media (min-width: 768px) {
    padding: var(--spacing-64) var(--spacing-32) 0 var(--spacing-32);
    row-gap: var(--spacing-64);
    border-top-right-radius: 1.6rem;
    border-top-left-radius: 1.6rem;

    div.footer-content {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  /* ======================================== */
  /* ============= MEDIA QUERY DESKTOP =============== */
  /* ======================================== */

  @media (min-width: 1440px) {
    padding: var(--spacing-135) var(--spacing-80) 0 var(--spacing-135);

    /* MAIN CONTENT CONTAINER */
    div.main-content-container {
      max-width: 75.3rem;
      align-self: center;
    }
  }
`;

export default Wrapper;
