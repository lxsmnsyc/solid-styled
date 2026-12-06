import type { JSX } from '@solidjs/web';
import type { IconName } from '../icons';
import { ICONS } from '../icons';

interface IconProps {
  name: IconName;
  class?: string;
}

/** A Lucide icon. Global `.icon` styles size it; it is always decorative. */
export default function Icon(props: IconProps): JSX.Element {
  return (
    <svg
      class={props.class ? `icon ${props.class}` : 'icon'}
      viewBox="0 0 24 24"
      aria-hidden="true"
      innerHTML={ICONS[props.name]}
    />
  );
}
