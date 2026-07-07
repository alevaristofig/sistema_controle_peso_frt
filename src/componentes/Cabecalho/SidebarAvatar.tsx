import { ReactElement } from 'react';

import avatarImg from '../../assets/coracao.jpeg';

const SidebarAvatar = (): ReactElement => {
    return (
        <div className="flex h-[150px] items-center justify-center pt-6">
            <img
                src={avatarImg}
                alt="Foto do Usuário"
                className="h-[90px] w-[90px] rounded-full object-cover shadow-md"
            />
        </div>
    );
};

export default SidebarAvatar;
