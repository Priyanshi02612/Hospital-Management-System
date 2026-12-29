import {
  LuHeartPulse,
  LuBrain,
  LuBone,
  LuBaby,
  LuSmile,
  LuFlaskConical,
  LuSparkles,
  LuStethoscope,
  LuShieldCheck,
  LuScan,
  LuActivity,
  LuEar,
} from 'react-icons/lu';
import cardioImg from '../../assets/departments/cardio.jpg';
import neuroImg from '../../assets/departments/neuro.jpg';
import orthoImg from '../../assets/departments/ortho.jpg';
import pediaImg from '../../assets/departments/pedia.jpg';
import dermaImg from '../../assets/departments/derma.jpg';
import oncoImg from '../../assets/departments/onco.jpg';
import radioImg from '../../assets/departments/radio.jpg';
import therapyImg from '../../assets/departments/therapy.jpg';
import entImg from '../../assets/departments/ent.jpg';
import servicesImg from '../../assets/services.png';

const ICON_MAP = {
  HeartPulse: LuHeartPulse,
  Brain: LuBrain,
  Bone: LuBone,
  Baby: LuBaby,
  Smile: LuSmile,
  FlaskConical: LuFlaskConical,
  Sparkles: LuSparkles,
  Stethoscope: LuStethoscope,
  ShieldPlus: LuShieldCheck,
  Scan: LuScan,
  Activity: LuActivity,
  Ear: LuEar,
};

const DEPARTMENT_IMAGE_MAP = {
  cardio: cardioImg,
  cardiology: cardioImg,
  neuro: neuroImg,
  neurology: neuroImg,
  ortho: orthoImg,
  orthopedics: orthoImg,
  pedia: pediaImg,
  pediatrics: pediaImg,
  derma: dermaImg,
  dermatology: dermaImg,
  onco: oncoImg,
  oncology: oncoImg,
  radio: radioImg,
  radiology: radioImg,
  therapy: therapyImg,
  'physical therapy': therapyImg,
  ent: entImg,
};

export const getMedicalIcon = (name) => ICON_MAP[name] || LuStethoscope;

export const getDepartmentImage = (keyOrSlug) => {
  if (!keyOrSlug) return servicesImg;
  const normalized = String(keyOrSlug).toLowerCase().trim();
  return DEPARTMENT_IMAGE_MAP[normalized] || servicesImg;
};

export default getMedicalIcon;
