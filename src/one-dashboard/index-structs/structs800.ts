/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { OneDashboardVariableItem,
oneDashboardVariableItemToTerraform,
oneDashboardVariableItemToHclTerraform,
OneDashboardVariableItemList,
OneDashboardVariableNrqlQuery,
oneDashboardVariableNrqlQueryToTerraform,
oneDashboardVariableNrqlQueryToHclTerraform,
OneDashboardVariableNrqlQueryOutputReference } from './structs400';
export interface OneDashboardVariableOptions {
  /**
  * Only applies to variables of type NRQL. With this turned on, query condition defined with the variable will not be included in the query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#excluded OneDashboard#excluded}
  */
  readonly excluded?: boolean | cdktn.IResolvable;
  /**
  * When set to true, the variable will be hidden from the variables bar on the dashboard.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#hidden_on_variables_bar OneDashboard#hidden_on_variables_bar}
  */
  readonly hiddenOnVariablesBar?: boolean | cdktn.IResolvable;
  /**
  * Only applies to variables of type NRQL. With this turned on, the time range for the NRQL query will override the time picker on dashboards and other pages. Turn this off to use the time picker as normal.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#ignore_time_range OneDashboard#ignore_time_range}
  */
  readonly ignoreTimeRange?: boolean | cdktn.IResolvable;
  /**
  * Show apply button when multi-selecting
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#show_apply_action OneDashboard#show_apply_action}
  */
  readonly showApplyAction?: boolean | cdktn.IResolvable;
}

export function oneDashboardVariableOptionsToTerraform(struct?: OneDashboardVariableOptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    excluded: cdktn.booleanToTerraform(struct!.excluded),
    hidden_on_variables_bar: cdktn.booleanToTerraform(struct!.hiddenOnVariablesBar),
    ignore_time_range: cdktn.booleanToTerraform(struct!.ignoreTimeRange),
    show_apply_action: cdktn.booleanToTerraform(struct!.showApplyAction),
  }
}


export function oneDashboardVariableOptionsToHclTerraform(struct?: OneDashboardVariableOptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    excluded: {
      value: cdktn.booleanToHclTerraform(struct!.excluded),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    hidden_on_variables_bar: {
      value: cdktn.booleanToHclTerraform(struct!.hiddenOnVariablesBar),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    ignore_time_range: {
      value: cdktn.booleanToHclTerraform(struct!.ignoreTimeRange),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    show_apply_action: {
      value: cdktn.booleanToHclTerraform(struct!.showApplyAction),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class OneDashboardVariableOptionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): OneDashboardVariableOptions | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._excluded !== undefined) {
      hasAnyValues = true;
      internalValueResult.excluded = this._excluded;
    }
    if (this._hiddenOnVariablesBar !== undefined) {
      hasAnyValues = true;
      internalValueResult.hiddenOnVariablesBar = this._hiddenOnVariablesBar;
    }
    if (this._ignoreTimeRange !== undefined) {
      hasAnyValues = true;
      internalValueResult.ignoreTimeRange = this._ignoreTimeRange;
    }
    if (this._showApplyAction !== undefined) {
      hasAnyValues = true;
      internalValueResult.showApplyAction = this._showApplyAction;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: OneDashboardVariableOptions | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._excluded = undefined;
      this._hiddenOnVariablesBar = undefined;
      this._ignoreTimeRange = undefined;
      this._showApplyAction = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._excluded = value.excluded;
      this._hiddenOnVariablesBar = value.hiddenOnVariablesBar;
      this._ignoreTimeRange = value.ignoreTimeRange;
      this._showApplyAction = value.showApplyAction;
    }
  }

  // excluded - computed: false, optional: true, required: false
  private _excluded?: boolean | cdktn.IResolvable; 
  public get excluded() {
    return this.getBooleanAttribute('excluded');
  }
  public set excluded(value: boolean | cdktn.IResolvable) {
    this._excluded = value;
  }
  public resetExcluded() {
    this._excluded = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get excludedInput() {
    return this._excluded;
  }

  // hidden_on_variables_bar - computed: false, optional: true, required: false
  private _hiddenOnVariablesBar?: boolean | cdktn.IResolvable; 
  public get hiddenOnVariablesBar() {
    return this.getBooleanAttribute('hidden_on_variables_bar');
  }
  public set hiddenOnVariablesBar(value: boolean | cdktn.IResolvable) {
    this._hiddenOnVariablesBar = value;
  }
  public resetHiddenOnVariablesBar() {
    this._hiddenOnVariablesBar = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hiddenOnVariablesBarInput() {
    return this._hiddenOnVariablesBar;
  }

  // ignore_time_range - computed: false, optional: true, required: false
  private _ignoreTimeRange?: boolean | cdktn.IResolvable; 
  public get ignoreTimeRange() {
    return this.getBooleanAttribute('ignore_time_range');
  }
  public set ignoreTimeRange(value: boolean | cdktn.IResolvable) {
    this._ignoreTimeRange = value;
  }
  public resetIgnoreTimeRange() {
    this._ignoreTimeRange = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ignoreTimeRangeInput() {
    return this._ignoreTimeRange;
  }

  // show_apply_action - computed: false, optional: true, required: false
  private _showApplyAction?: boolean | cdktn.IResolvable; 
  public get showApplyAction() {
    return this.getBooleanAttribute('show_apply_action');
  }
  public set showApplyAction(value: boolean | cdktn.IResolvable) {
    this._showApplyAction = value;
  }
  public resetShowApplyAction() {
    this._showApplyAction = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get showApplyActionInput() {
    return this._showApplyAction;
  }
}

export class OneDashboardVariableOptionsList extends cdktn.ComplexList {
  public internalValue? : OneDashboardVariableOptions[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): OneDashboardVariableOptionsOutputReference {
    return new OneDashboardVariableOptionsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface OneDashboardVariable {
  /**
  * Default values for this variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#default_values OneDashboard#default_values}
  */
  readonly defaultValues?: string[];
  /**
  * Indicates whether this variable supports multiple selection or not. Only applies to variables of type NRQL or ENUM.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#is_multi_selection OneDashboard#is_multi_selection}
  */
  readonly isMultiSelection?: boolean | cdktn.IResolvable;
  /**
  * The variable identifier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#name OneDashboard#name}
  */
  readonly name: string;
  /**
  * Indicates the strategy to apply when replacing a variable in a NRQL query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#replacement_strategy OneDashboard#replacement_strategy}
  */
  readonly replacementStrategy: string;
  /**
  * Human-friendly display string for this variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#title OneDashboard#title}
  */
  readonly title: string;
  /**
  * Specifies the data type of the variable and where its possible values may come from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#type OneDashboard#type}
  */
  readonly type: string;
  /**
  * item block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#item OneDashboard#item}
  */
  readonly item?: OneDashboardVariableItem[] | cdktn.IResolvable;
  /**
  * nrql_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#nrql_query OneDashboard#nrql_query}
  */
  readonly nrqlQuery?: OneDashboardVariableNrqlQuery;
  /**
  * options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/resources/one_dashboard#options OneDashboard#options}
  */
  readonly options?: OneDashboardVariableOptions[] | cdktn.IResolvable;
}

export function oneDashboardVariableToTerraform(struct?: OneDashboardVariable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    default_values: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.defaultValues),
    is_multi_selection: cdktn.booleanToTerraform(struct!.isMultiSelection),
    name: cdktn.stringToTerraform(struct!.name),
    replacement_strategy: cdktn.stringToTerraform(struct!.replacementStrategy),
    title: cdktn.stringToTerraform(struct!.title),
    type: cdktn.stringToTerraform(struct!.type),
    item: cdktn.listMapper(oneDashboardVariableItemToTerraform, true)(struct!.item),
    nrql_query: oneDashboardVariableNrqlQueryToTerraform(struct!.nrqlQuery),
    options: cdktn.listMapper(oneDashboardVariableOptionsToTerraform, true)(struct!.options),
  }
}


export function oneDashboardVariableToHclTerraform(struct?: OneDashboardVariable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    default_values: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.defaultValues),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    is_multi_selection: {
      value: cdktn.booleanToHclTerraform(struct!.isMultiSelection),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    replacement_strategy: {
      value: cdktn.stringToHclTerraform(struct!.replacementStrategy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title: {
      value: cdktn.stringToHclTerraform(struct!.title),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    item: {
      value: cdktn.listMapperHcl(oneDashboardVariableItemToHclTerraform, true)(struct!.item),
      isBlock: true,
      type: "list",
      storageClassType: "OneDashboardVariableItemList",
    },
    nrql_query: {
      value: oneDashboardVariableNrqlQueryToHclTerraform(struct!.nrqlQuery),
      isBlock: true,
      type: "list",
      storageClassType: "OneDashboardVariableNrqlQueryList",
    },
    options: {
      value: cdktn.listMapperHcl(oneDashboardVariableOptionsToHclTerraform, true)(struct!.options),
      isBlock: true,
      type: "list",
      storageClassType: "OneDashboardVariableOptionsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class OneDashboardVariableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): OneDashboardVariable | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._defaultValues !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultValues = this._defaultValues;
    }
    if (this._isMultiSelection !== undefined) {
      hasAnyValues = true;
      internalValueResult.isMultiSelection = this._isMultiSelection;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._replacementStrategy !== undefined) {
      hasAnyValues = true;
      internalValueResult.replacementStrategy = this._replacementStrategy;
    }
    if (this._title !== undefined) {
      hasAnyValues = true;
      internalValueResult.title = this._title;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._item?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.item = this._item?.internalValue;
    }
    if (this._nrqlQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.nrqlQuery = this._nrqlQuery?.internalValue;
    }
    if (this._options?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.options = this._options?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: OneDashboardVariable | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._defaultValues = undefined;
      this._isMultiSelection = undefined;
      this._name = undefined;
      this._replacementStrategy = undefined;
      this._title = undefined;
      this._type = undefined;
      this._item.internalValue = undefined;
      this._nrqlQuery.internalValue = undefined;
      this._options.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._defaultValues = value.defaultValues;
      this._isMultiSelection = value.isMultiSelection;
      this._name = value.name;
      this._replacementStrategy = value.replacementStrategy;
      this._title = value.title;
      this._type = value.type;
      this._item.internalValue = value.item;
      this._nrqlQuery.internalValue = value.nrqlQuery;
      this._options.internalValue = value.options;
    }
  }

  // default_values - computed: false, optional: true, required: false
  private _defaultValues?: string[]; 
  public get defaultValues() {
    return this.getListAttribute('default_values');
  }
  public set defaultValues(value: string[]) {
    this._defaultValues = value;
  }
  public resetDefaultValues() {
    this._defaultValues = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultValuesInput() {
    return this._defaultValues;
  }

  // is_multi_selection - computed: false, optional: true, required: false
  private _isMultiSelection?: boolean | cdktn.IResolvable; 
  public get isMultiSelection() {
    return this.getBooleanAttribute('is_multi_selection');
  }
  public set isMultiSelection(value: boolean | cdktn.IResolvable) {
    this._isMultiSelection = value;
  }
  public resetIsMultiSelection() {
    this._isMultiSelection = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isMultiSelectionInput() {
    return this._isMultiSelection;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // replacement_strategy - computed: false, optional: false, required: true
  private _replacementStrategy?: string; 
  public get replacementStrategy() {
    return this.getStringAttribute('replacement_strategy');
  }
  public set replacementStrategy(value: string) {
    this._replacementStrategy = value;
  }
  // Temporarily expose input value. Use with caution.
  public get replacementStrategyInput() {
    return this._replacementStrategy;
  }

  // title - computed: false, optional: false, required: true
  private _title?: string; 
  public get title() {
    return this.getStringAttribute('title');
  }
  public set title(value: string) {
    this._title = value;
  }
  // Temporarily expose input value. Use with caution.
  public get titleInput() {
    return this._title;
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // item - computed: false, optional: true, required: false
  private _item = new OneDashboardVariableItemList(this, "item", false);
  public get item() {
    return this._item;
  }
  public putItem(value: OneDashboardVariableItem[] | cdktn.IResolvable) {
    this._item.internalValue = value;
  }
  public resetItem() {
    this._item.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get itemInput() {
    return this._item.internalValue;
  }

  // nrql_query - computed: false, optional: true, required: false
  private _nrqlQuery = new OneDashboardVariableNrqlQueryOutputReference(this, "nrql_query");
  public get nrqlQuery() {
    return this._nrqlQuery;
  }
  public putNrqlQuery(value: OneDashboardVariableNrqlQuery) {
    this._nrqlQuery.internalValue = value;
  }
  public resetNrqlQuery() {
    this._nrqlQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nrqlQueryInput() {
    return this._nrqlQuery.internalValue;
  }

  // options - computed: false, optional: true, required: false
  private _options = new OneDashboardVariableOptionsList(this, "options", false);
  public get options() {
    return this._options;
  }
  public putOptions(value: OneDashboardVariableOptions[] | cdktn.IResolvable) {
    this._options.internalValue = value;
  }
  public resetOptions() {
    this._options.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get optionsInput() {
    return this._options.internalValue;
  }
}

export class OneDashboardVariableList extends cdktn.ComplexList {
  public internalValue? : OneDashboardVariable[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): OneDashboardVariableOutputReference {
    return new OneDashboardVariableOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
