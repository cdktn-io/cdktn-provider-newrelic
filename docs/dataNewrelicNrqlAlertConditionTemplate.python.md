# `dataNewrelicNrqlAlertConditionTemplate` Submodule <a name="`dataNewrelicNrqlAlertConditionTemplate` Submodule" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataNewrelicNrqlAlertConditionTemplate <a name="DataNewrelicNrqlAlertConditionTemplate" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template | newrelic_nrql_alert_condition_template}.

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer"></a>

```python
from cdktn_provider_newrelic import data_newrelic_nrql_alert_condition_template

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  entity_domain: str,
  entity_type: str,
  key: str,
  standard_key: str,
  account_id: typing.Union[int, float] = None,
  id: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.entityDomain">entity_domain</a></code> | <code>str</code> | The domain of the entities the standard applies to, e.g. `INFRA`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.entityType">entity_type</a></code> | <code>str</code> | The type of the entities the standard applies to, e.g. `HOST`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.key">key</a></code> | <code>str</code> | The template's key, unique within the standard, e.g. `infrastructure_agent`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.standardKey">standard_key</a></code> | <code>str</code> | The standard's key, unique within the entity type, e.g. `cpu_usage`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.accountId">account_id</a></code> | <code>typing.Union[int, float]</code> | The New Relic account ID to read the standard in. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id \| DataNewrelicNrqlAlertConditionTemplate#id}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `entity_domain`<sup>Required</sup> <a name="entity_domain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.entityDomain"></a>

- *Type:* str

The domain of the entities the standard applies to, e.g. `INFRA`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_domain | DataNewrelicNrqlAlertConditionTemplate#entity_domain}

---

##### `entity_type`<sup>Required</sup> <a name="entity_type" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.entityType"></a>

- *Type:* str

The type of the entities the standard applies to, e.g. `HOST`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_type | DataNewrelicNrqlAlertConditionTemplate#entity_type}

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.key"></a>

- *Type:* str

The template's key, unique within the standard, e.g. `infrastructure_agent`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#key | DataNewrelicNrqlAlertConditionTemplate#key}

---

##### `standard_key`<sup>Required</sup> <a name="standard_key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.standardKey"></a>

- *Type:* str

The standard's key, unique within the entity type, e.g. `cpu_usage`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#standard_key | DataNewrelicNrqlAlertConditionTemplate#standard_key}

---

##### `account_id`<sup>Optional</sup> <a name="account_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.accountId"></a>

- *Type:* typing.Union[int, float]

The New Relic account ID to read the standard in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#account_id | DataNewrelicNrqlAlertConditionTemplate#account_id}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id | DataNewrelicNrqlAlertConditionTemplate#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetAccountId">reset_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetId">reset_id</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `reset_account_id` <a name="reset_account_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetAccountId"></a>

```python
def reset_account_id() -> None
```

##### `reset_id` <a name="reset_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetId"></a>

```python
def reset_id() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataNewrelicNrqlAlertConditionTemplate resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct"></a>

```python
from cdktn_provider_newrelic import data_newrelic_nrql_alert_condition_template

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement"></a>

```python
from cdktn_provider_newrelic import data_newrelic_nrql_alert_condition_template

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource"></a>

```python
from cdktn_provider_newrelic import data_newrelic_nrql_alert_condition_template

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport"></a>

```python
from cdktn_provider_newrelic import data_newrelic_nrql_alert_condition_template

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataNewrelicNrqlAlertConditionTemplate resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataNewrelicNrqlAlertConditionTemplate to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataNewrelicNrqlAlertConditionTemplate that should be imported.

Refer to the {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataNewrelicNrqlAlertConditionTemplate to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.version">version</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountIdInput">account_id_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomainInput">entity_domain_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityTypeInput">entity_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKeyInput">standard_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountId">account_id</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomain">entity_domain</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityType">entity_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKey">standard_key</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.version"></a>

```python
version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `account_id_input`<sup>Optional</sup> <a name="account_id_input" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountIdInput"></a>

```python
account_id_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `entity_domain_input`<sup>Optional</sup> <a name="entity_domain_input" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomainInput"></a>

```python
entity_domain_input: str
```

- *Type:* str

---

##### `entity_type_input`<sup>Optional</sup> <a name="entity_type_input" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityTypeInput"></a>

```python
entity_type_input: str
```

- *Type:* str

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `standard_key_input`<sup>Optional</sup> <a name="standard_key_input" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKeyInput"></a>

```python
standard_key_input: str
```

- *Type:* str

---

##### `account_id`<sup>Required</sup> <a name="account_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountId"></a>

```python
account_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `entity_domain`<sup>Required</sup> <a name="entity_domain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomain"></a>

```python
entity_domain: str
```

- *Type:* str

---

##### `entity_type`<sup>Required</sup> <a name="entity_type" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityType"></a>

```python
entity_type: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `standard_key`<sup>Required</sup> <a name="standard_key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKey"></a>

```python
standard_key: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataNewrelicNrqlAlertConditionTemplateConfig <a name="DataNewrelicNrqlAlertConditionTemplateConfig" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.Initializer"></a>

```python
from cdktn_provider_newrelic import data_newrelic_nrql_alert_condition_template

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  entity_domain: str,
  entity_type: str,
  key: str,
  standard_key: str,
  account_id: typing.Union[int, float] = None,
  id: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityDomain">entity_domain</a></code> | <code>str</code> | The domain of the entities the standard applies to, e.g. `INFRA`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityType">entity_type</a></code> | <code>str</code> | The type of the entities the standard applies to, e.g. `HOST`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.key">key</a></code> | <code>str</code> | The template's key, unique within the standard, e.g. `infrastructure_agent`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.standardKey">standard_key</a></code> | <code>str</code> | The standard's key, unique within the entity type, e.g. `cpu_usage`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.accountId">account_id</a></code> | <code>typing.Union[int, float]</code> | The New Relic account ID to read the standard in. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id \| DataNewrelicNrqlAlertConditionTemplate#id}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `entity_domain`<sup>Required</sup> <a name="entity_domain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityDomain"></a>

```python
entity_domain: str
```

- *Type:* str

The domain of the entities the standard applies to, e.g. `INFRA`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_domain | DataNewrelicNrqlAlertConditionTemplate#entity_domain}

---

##### `entity_type`<sup>Required</sup> <a name="entity_type" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityType"></a>

```python
entity_type: str
```

- *Type:* str

The type of the entities the standard applies to, e.g. `HOST`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_type | DataNewrelicNrqlAlertConditionTemplate#entity_type}

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.key"></a>

```python
key: str
```

- *Type:* str

The template's key, unique within the standard, e.g. `infrastructure_agent`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#key | DataNewrelicNrqlAlertConditionTemplate#key}

---

##### `standard_key`<sup>Required</sup> <a name="standard_key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.standardKey"></a>

```python
standard_key: str
```

- *Type:* str

The standard's key, unique within the entity type, e.g. `cpu_usage`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#standard_key | DataNewrelicNrqlAlertConditionTemplate#standard_key}

---

##### `account_id`<sup>Optional</sup> <a name="account_id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.accountId"></a>

```python
account_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The New Relic account ID to read the standard in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#account_id | DataNewrelicNrqlAlertConditionTemplate#account_id}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id | DataNewrelicNrqlAlertConditionTemplate#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---



