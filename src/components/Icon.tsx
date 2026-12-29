const paths = {
  call: "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.300 0 .700-.200 1z",
  directions: "M12 2a7 7 0 0 0-7 7c0 5.200 7 13 7 13s7-7.800 7-13a7 7 0 0 0-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z",
  whatsapp: "M12 2a10 10 0 0 0-8.600 15L2 22l5.100-1.300A10 10 0 1 0 12 2zM8.500 7c.3 0 .6 0 .8.500l.8 1.900c.1.300 0 .500-.100.700l-.7.900c.8 1.500 2 2.600 3.600 3.300l.9-1c.2-.3.500-.3.700-.2l1.900.9c.4.2.500.400.400.800-.2 1.300-1.300 2-2.400 2-3.500-.3-7.300-3.700-7.700-7.200C6.700 8.300 7.500 7 8.500 7z",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0" fill="currentColor" fillRule="evenodd">
      <path d={paths[name]} />
    </svg>
  );
}
