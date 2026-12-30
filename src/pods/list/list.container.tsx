import React from 'react';
import { ENV } from '#core/constants';
import * as api from './api';
import { mapMemberListFromApiToVm } from './list.mappers';
import { ListComponent } from './list.component';
import { Member } from './list.vm';

interface Props {
  className?: string;
}

export const ListContainer: React.FC<Props> = (props) => {
  const { className } = props;
  const [organization] = React.useState(ENV.ORGANIZATION);
  const [memberList, setMemberList] = React.useState<Member[]>([]);

  const [error, setError] = React.useState('');

  const handleLoadMemberList = async () => {
    if (!organization) {
      setError('Falta la variable PUBLIC_ORGANIZATION.');
      return;
    }

    try {
      const apiMemberList = await api.getMemberList(organization);
      const vmMemberList = mapMemberListFromApiToVm(apiMemberList);
      setMemberList(vmMemberList);
    } catch (error) {
      setError((error as Error).message);
    }
  };

  React.useEffect(() => {
    handleLoadMemberList();
  }, [organization]);

  return (
    <ListComponent
      className={className}
      organization={organization}
      memberList={memberList}
      error={error}
    />
  );
};
