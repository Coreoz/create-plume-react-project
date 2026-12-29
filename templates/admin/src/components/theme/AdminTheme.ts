import DefaultFilter from '@components/features/filter/DefaultFilter.tsx';
import DefaultFilterGroup from '@components/features/filter/DefaultFilterGroup.tsx';
import DefaultFilterInputSearch from '@components/features/filter/DefaultFilterInputSearch.tsx';
import DefaultFilterMenu from '@components/features/filter/DefaultFilterMenu.tsx';
import DefaultFormField from '@components/features/form/DefaultFormField';
import DefaultInputPassword from '@components/features/form/DefaultInputPassword';
import DefaultInputSelect from '@components/features/form/DefaultInputSelect';
import DefaultInputText from '@components/features/form/DefaultInputText';
import DefaultList from '@components/features/list/DefaultList.tsx';
import DefaultListHead from '@components/features/list/DefaultListHead.tsx';
import DefaultSortSelect from '@components/features/sort/DefaultSortSelect.tsx';
import ConfirmationPopIn from '@components/theme/popin/confirmation/ConfirmationPopIn';
import ListItem from '@theme/list/item/ListItem';
import {
  ActionButtonProps,
  ActionContainerProps,
  ActionLinkProps,
} from '@lib/plume-admin-theme/action/ActionProps';
import { FormFieldProps } from '@lib/plume-admin-theme/form/FormFieldProps';
import {
  InputPasswordProps,
  InputSelectProps,
  InputTextProps,
} from '@lib/plume-admin-theme/form/FormInputProps';
import { FormContainerProps } from '@lib/plume-admin-theme/form/FormProps';
import { ListHeadProps, ListItemProps, ListProps } from '@lib/plume-admin-theme/list/ListProps';
import {
  PanelContentElementColumnProps,
  PanelContentElementProps,
  PanelProps,
  PanelTitleProps,
} from '@lib/plume-admin-theme/panel/PanelProps';
import PlumeAdminTheme from '@lib/plume-admin-theme/PlumeAdminTheme';
import { ConfirmationPopInProps, PopinProps } from '@lib/plume-admin-theme/popin/PopinProps';
import {
  FilterContainerProps,
  FilterGroupProps,
  FilterInputSearchProps,
  FilterMenuProps,
} from '@lib/plume-search/filters/FilterTypes';
import { SortSelectProps } from '@lib/plume-search/sorts/SortTypes';
import {
  LegacyActionButton,
  LegacyActionLink,
  LegacyActionsContainer,
} from '@theme/action/LegacyActionAdapter';
import { ReactNode } from 'react';
import { FieldValues } from 'react-hook-form';
import FormContainer from './form/FormContainer';
import Panel from './panel/Panel';
import PanelContent from './panel/PanelContent';
import PanelContentElement from './panel/PanelContentElement';
import PanelContentElementColumn from './panel/PanelContentElementColumn';
import PanelSeparator from './panel/PanelSeparator';
import PanelTitle from './panel/title/PanelTitle';
import Popin from './popin/Popin';

export default class AdminTheme implements PlumeAdminTheme {
  // actions

  actionsContainer: (props: ActionContainerProps) => ReactNode = LegacyActionsContainer;

  actionButton: (props: ActionButtonProps) => ReactNode = LegacyActionButton;

  actionLink: (props: ActionLinkProps) => ReactNode = LegacyActionLink;

  // layout

  panel: (props: PanelProps) => ReactNode = Panel;

  panelSeparator: () => ReactNode = PanelSeparator;

  panelTitle: (props: PanelTitleProps) => ReactNode = PanelTitle;

  panelContent: (props: PanelProps) => ReactNode = PanelContent;

  panelContentElement: (props: PanelContentElementProps) => ReactNode = PanelContentElement;

  panelContentElementColumn: (props: PanelContentElementColumnProps) => ReactNode = PanelContentElementColumn;

  // lists

  listHead: (props: ListHeadProps) => ReactNode = DefaultListHead;

  list: (props: ListProps) => ReactNode = DefaultList;

  listItem: (props: ListItemProps) => ReactNode = ListItem;

  // popin

  popin: (props: PopinProps) => ReactNode = Popin;

  confirmationPopIn: (props: ConfirmationPopInProps) => ReactNode = ConfirmationPopIn;

  // form
  formContainer: <TFieldValues extends FieldValues = FieldValues>(
    props: FormContainerProps<TFieldValues>,
  ) => ReactNode = FormContainer;

  formField: (props: FormFieldProps) => ReactNode = DefaultFormField;

  inputText: (props: InputTextProps) => ReactNode = DefaultInputText;

  inputSelect: (props: InputSelectProps) => ReactNode = DefaultInputSelect;

  inputPassword: (props: InputPasswordProps) => ReactNode = DefaultInputPassword;

  // filters

  filterMenu: (props: FilterMenuProps) => ReactNode = DefaultFilterMenu;

  filter: (props: FilterContainerProps) => ReactNode = DefaultFilter;

  filterGroup: (props: FilterGroupProps) => ReactNode = DefaultFilterGroup;

  filterInputSearch: (props: FilterInputSearchProps) => ReactNode = DefaultFilterInputSearch;

  // sort

  sortSelect: <S extends string>(props: SortSelectProps<S>) => ReactNode = DefaultSortSelect;
}
