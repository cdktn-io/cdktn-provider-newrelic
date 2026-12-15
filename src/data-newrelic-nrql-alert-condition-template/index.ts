/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataNewrelicNrqlAlertConditionTemplateConfig extends cdktn.TerraformMetaArguments {
  /**
  * The New Relic account ID to read the standard in.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template#account_id DataNewrelicNrqlAlertConditionTemplate#account_id}
  */
  readonly accountId?: number;
  /**
  * The domain of the entities the standard applies to, e.g. `INFRA`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template#entity_domain DataNewrelicNrqlAlertConditionTemplate#entity_domain}
  */
  readonly entityDomain: string;
  /**
  * The type of the entities the standard applies to, e.g. `HOST`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template#entity_type DataNewrelicNrqlAlertConditionTemplate#entity_type}
  */
  readonly entityType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template#id DataNewrelicNrqlAlertConditionTemplate#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * The template's key, unique within the standard, e.g. `infrastructure_agent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template#key DataNewrelicNrqlAlertConditionTemplate#key}
  */
  readonly key: string;
  /**
  * The standard's key, unique within the entity type, e.g. `cpu_usage`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template#standard_key DataNewrelicNrqlAlertConditionTemplate#standard_key}
  */
  readonly standardKey: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template newrelic_nrql_alert_condition_template}
*/
export class DataNewrelicNrqlAlertConditionTemplate extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "newrelic_nrql_alert_condition_template";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataNewrelicNrqlAlertConditionTemplate resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataNewrelicNrqlAlertConditionTemplate to import
  * @param importFromId The id of the existing DataNewrelicNrqlAlertConditionTemplate that should be imported. Refer to the {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataNewrelicNrqlAlertConditionTemplate to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "newrelic_nrql_alert_condition_template", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.0/docs/data-sources/nrql_alert_condition_template newrelic_nrql_alert_condition_template} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataNewrelicNrqlAlertConditionTemplateConfig
  */
  public constructor(scope: Construct, id: string, config: DataNewrelicNrqlAlertConditionTemplateConfig) {
    super(scope, id, {
      terraformResourceType: 'newrelic_nrql_alert_condition_template',
      terraformGeneratorMetadata: {
        providerName: 'newrelic',
        providerVersion: '3.104.0',
        providerVersionConstraint: '~> 3.7'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._accountId = config.accountId;
    this._entityDomain = config.entityDomain;
    this._entityType = config.entityType;
    this._id = config.id;
    this._key = config.key;
    this._standardKey = config.standardKey;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // account_id - computed: true, optional: true, required: false
  private _accountId?: number; 
  public get accountId() {
    return this.getNumberAttribute('account_id');
  }
  public set accountId(value: number) {
    this._accountId = value;
  }
  public resetAccountId() {
    this._accountId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accountIdInput() {
    return this._accountId;
  }

  // entity_domain - computed: false, optional: false, required: true
  private _entityDomain?: string; 
  public get entityDomain() {
    return this.getStringAttribute('entity_domain');
  }
  public set entityDomain(value: string) {
    this._entityDomain = value;
  }
  // Temporarily expose input value. Use with caution.
  public get entityDomainInput() {
    return this._entityDomain;
  }

  // entity_type - computed: false, optional: false, required: true
  private _entityType?: string; 
  public get entityType() {
    return this.getStringAttribute('entity_type');
  }
  public set entityType(value: string) {
    this._entityType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get entityTypeInput() {
    return this._entityType;
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // key - computed: false, optional: false, required: true
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // standard_key - computed: false, optional: false, required: true
  private _standardKey?: string; 
  public get standardKey() {
    return this.getStringAttribute('standard_key');
  }
  public set standardKey(value: string) {
    this._standardKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get standardKeyInput() {
    return this._standardKey;
  }

  // version - computed: true, optional: false, required: false
  public get version() {
    return this.getNumberAttribute('version');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      account_id: cdktn.numberToTerraform(this._accountId),
      entity_domain: cdktn.stringToTerraform(this._entityDomain),
      entity_type: cdktn.stringToTerraform(this._entityType),
      id: cdktn.stringToTerraform(this._id),
      key: cdktn.stringToTerraform(this._key),
      standard_key: cdktn.stringToTerraform(this._standardKey),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      account_id: {
        value: cdktn.numberToHclTerraform(this._accountId),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      entity_domain: {
        value: cdktn.stringToHclTerraform(this._entityDomain),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      entity_type: {
        value: cdktn.stringToHclTerraform(this._entityType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      key: {
        value: cdktn.stringToHclTerraform(this._key),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      standard_key: {
        value: cdktn.stringToHclTerraform(this._standardKey),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
