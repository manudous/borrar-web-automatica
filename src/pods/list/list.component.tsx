import React from 'react';
import { cx } from '@emotion/css';
import { Alert, Typography } from '@mui/material';
import { TableComponent } from './components';
import { Member } from './list.vm';
import * as classes from './list.styles';

interface Props {
  organization: string;
  memberList: Member[];
  error: string;
  className?: string;
}

export const ListComponent: React.FC<Props> = (props) => {
  const { organization, memberList, error, className } = props;

  return (
    <div className={cx(classes.root, className)}>
      <Typography className={classes.title} variant="h2">
        Versión 2 · Organización: {organization}
      </Typography>
      {error ? (
        <Alert severity="warning">{error}</Alert>
      ) : (
        <TableComponent
          className={classes.memberList}
          memberList={memberList}
        />
      )}
    </div>
  );
};
