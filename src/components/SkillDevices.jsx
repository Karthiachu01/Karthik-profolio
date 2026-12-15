const LAPTOP_IMAGES = {
  frontend: '/images/skill-laptop-frontend.webp',
  tools: '/images/skill-laptop-tools.webp',
  ml: '/images/skill-laptop-ml.webp',
};

const LAPTOP_ALTS = {
  frontend: 'Frontend development laptop',
  tools: 'Developer tools laptop',
  ml: 'Data science and machine learning laptop',
};

export function LaptopDevice({ variant = 'frontend' }) {
  return (
    <img
      className="device-img device-laptop"
      src={LAPTOP_IMAGES[variant] || LAPTOP_IMAGES.frontend}
      alt={LAPTOP_ALTS[variant] || LAPTOP_ALTS.frontend}
      width="1152"
      height="864"
      decoding="async"
    />
  );
}

export function MonitorDevice() {
  return (
    <img
      className="device-img device-monitor"
      src="/images/skill-monitor-backend.webp"
      alt="Backend server monitor"
      width="1152"
      height="864"
      decoding="async"
    />
  );
}

export function DatabaseDevice() {
  return (
    <img
      className="device-img device-database"
      src="/images/skill-database.webp"
      alt="3D database storage stack"
      width="1024"
      height="1024"
      decoding="async"
    />
  );
}
