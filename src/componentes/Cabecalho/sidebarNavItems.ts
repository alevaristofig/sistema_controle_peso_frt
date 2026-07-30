import { FiHome } from 'react-icons/fi';
import { VscPerson } from 'react-icons/vsc';
import { LiaWeightHangingSolid, LiaRunningSolid } from 'react-icons/lia';
import { GiWeightLiftingUp } from 'react-icons/gi';
import { FaBowlFood } from 'react-icons/fa6';
import { BiFoodMenu } from 'react-icons/bi';
import { CiMedicalClipboard } from 'react-icons/ci';
import { TbLogout2 } from 'react-icons/tb';

import { SvgIconComponent } from '../../types/icon';

export type SidebarNavItemConfig = {
    label: string;
    icon: SvgIconComponent;
    getPath: (userId?: number) => string;
    end?: boolean;
};

export const sidebarNavItems: SidebarNavItemConfig[] = [
    { label: 'Home', icon: FiHome as SvgIconComponent, getPath: () => '/', end: true },
    { label: 'Pessoa', icon: VscPerson as SvgIconComponent, getPath: (userId) => `/editarpessoa/${userId}` },
    { label: 'Peso', icon: LiaWeightHangingSolid as SvgIconComponent, getPath: () => '/peso/1' },
    { label: 'Exercício', icon: LiaRunningSolid as SvgIconComponent, getPath: () => '/exercicio/1' },
    { label: 'Treino', icon: GiWeightLiftingUp as SvgIconComponent, getPath: () => '/treino/1' },
    { label: 'Alimento', icon: FaBowlFood as SvgIconComponent, getPath: () => '/alimento/1' },
    { label: 'Dieta', icon: BiFoodMenu as SvgIconComponent, getPath: () => '/dieta/1' },
    { label: 'Histórico Médico', icon: CiMedicalClipboard as SvgIconComponent, getPath: () => '/historicomedico/1' },
    { label: 'Sair', icon: TbLogout2 as SvgIconComponent, getPath: () => '/logout' },
];
