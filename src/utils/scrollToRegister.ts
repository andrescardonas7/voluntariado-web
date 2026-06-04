export const REGISTER_SECTION_ID = 'registro';

export function scrollToRegister(): void {
  document.getElementById(REGISTER_SECTION_ID)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}
