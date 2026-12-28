# `nrqlAlertCondition` Submodule <a name="`nrqlAlertCondition` Submodule" id="@cdktn/provider-newrelic.nrqlAlertCondition"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### NrqlAlertCondition <a name="NrqlAlertCondition" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition | newrelic_nrql_alert_condition}.

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertCondition(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  policy_id: typing.Union[int, float],
  account_id: typing.Union[int, float] = None,
  aggregation_delay: str = None,
  aggregation_method: str = None,
  aggregation_timer: str = None,
  aggregation_window: typing.Union[int, float] = None,
  baseline_direction: str = None,
  close_violations_on_expiration: bool | IResolvable = None,
  critical: NrqlAlertConditionCritical = None,
  description: str = None,
  enabled: bool | IResolvable = None,
  evaluation_delay: typing.Union[int, float] = None,
  expiration_duration: typing.Union[int, float] = None,
  fill_option: str = None,
  fill_value: typing.Union[int, float] = None,
  id: str = None,
  ignore_on_expected_termination: bool | IResolvable = None,
  name: str = None,
  nrql: NrqlAlertConditionNrql = None,
  open_violation_on_expiration: bool | IResolvable = None,
  outlier_configuration: NrqlAlertConditionOutlierConfiguration = None,
  runbook_url: str = None,
  signal_seasonality: str = None,
  slide_by: typing.Union[int, float] = None,
  target_entity: str = None,
  template: NrqlAlertConditionTemplate = None,
  term: IResolvable | typing.List[NrqlAlertConditionTerm] = None,
  timeouts: NrqlAlertConditionTimeouts = None,
  title_template: str = None,
  type: str = None,
  violation_time_limit: str = None,
  violation_time_limit_seconds: typing.Union[int, float] = None,
  warning: NrqlAlertConditionWarning = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.policyId">policy_id</a></code> | <code>typing.Union[int, float]</code> | The ID of the policy where this condition should be used. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.accountId">account_id</a></code> | <code>typing.Union[int, float]</code> | The New Relic account ID for managing your NRQL alert conditions. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.aggregationDelay">aggregation_delay</a></code> | <code>str</code> | How long we wait for data that belongs in each aggregation window. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.aggregationMethod">aggregation_method</a></code> | <code>str</code> | The method that determines when we consider an aggregation window to be complete so that we can evaluate the signal for incidents. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.aggregationTimer">aggregation_timer</a></code> | <code>str</code> | How long we wait after each data point arrives to make sure we've processed the whole batch. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.aggregationWindow">aggregation_window</a></code> | <code>typing.Union[int, float]</code> | The duration of the time window used to evaluate the NRQL query, in seconds. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.baselineDirection">baseline_direction</a></code> | <code>str</code> | The baseline direction of a baseline NRQL alert condition. Valid values are: 'LOWER_ONLY', 'UPPER_AND_LOWER', 'UPPER_ONLY' (case insensitive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.closeViolationsOnExpiration">close_violations_on_expiration</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to close all open incidents when the signal expires. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.critical">critical</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a></code> | critical block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.description">description</a></code> | <code>str</code> | The description of the NRQL alert condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether or not to enable the alert condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.evaluationDelay">evaluation_delay</a></code> | <code>typing.Union[int, float]</code> | How long we wait until the signal starts evaluating. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.expirationDuration">expiration_duration</a></code> | <code>typing.Union[int, float]</code> | The amount of time (in seconds) to wait before considering the signal expired. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.fillOption">fill_option</a></code> | <code>str</code> | Which strategy to use when filling gaps in the signal. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.fillValue">fill_value</a></code> | <code>typing.Union[int, float]</code> | If using the 'static' fill option, this value will be used for filling gaps in the signal. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id \| NrqlAlertCondition#id}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.ignoreOnExpectedTermination">ignore_on_expected_termination</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to ignore expected termination of a signal when considering whether to create a loss of signal incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.name">name</a></code> | <code>str</code> | The title of the condition. Required without a template. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.nrql">nrql</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a></code> | nrql block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.openViolationOnExpiration">open_violation_on_expiration</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to create a new incident to capture that the signal expired. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.outlierConfiguration">outlier_configuration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a></code> | outlier_configuration block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.runbookUrl">runbook_url</a></code> | <code>str</code> | Runbook URL to display in notifications. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.signalSeasonality">signal_seasonality</a></code> | <code>str</code> | Seasonality under which a condition's signal(s) are evaluated. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.slideBy">slide_by</a></code> | <code>typing.Union[int, float]</code> | The duration of overlapping time windows used to smooth the chart line, in seconds. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.targetEntity">target_entity</a></code> | <code>str</code> | BETA PREVIEW: the `target_entity` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.template">template</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a></code> | template block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.term">term</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]</code> | term block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a></code> | timeouts block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.titleTemplate">title_template</a></code> | <code>str</code> | This field allows you to create a custom title to be used when incidents are opened by the condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.type">type</a></code> | <code>str</code> | The type of NRQL alert condition to create. Valid values are: 'static', 'baseline', 'outlier'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.violationTimeLimit">violation_time_limit</a></code> | <code>str</code> | Sets a time limit, in hours, that will automatically force-close a long-lasting incident after the time limit you select. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.violationTimeLimitSeconds">violation_time_limit_seconds</a></code> | <code>typing.Union[int, float]</code> | Sets a time limit, in seconds, that will automatically force-close a long-lasting incident after the time limit you select. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.warning">warning</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a></code> | warning block. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `policy_id`<sup>Required</sup> <a name="policy_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.policyId"></a>

- *Type:* typing.Union[int, float]

The ID of the policy where this condition should be used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#policy_id | NrqlAlertCondition#policy_id}

---

##### `account_id`<sup>Optional</sup> <a name="account_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.accountId"></a>

- *Type:* typing.Union[int, float]

The New Relic account ID for managing your NRQL alert conditions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#account_id | NrqlAlertCondition#account_id}

---

##### `aggregation_delay`<sup>Optional</sup> <a name="aggregation_delay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.aggregationDelay"></a>

- *Type:* str

How long we wait for data that belongs in each aggregation window.

Depending on your data, a longer delay may increase accuracy but delay notifications. Use aggregationDelay with the EVENT_FLOW and CADENCE aggregation methods.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_delay | NrqlAlertCondition#aggregation_delay}

---

##### `aggregation_method`<sup>Optional</sup> <a name="aggregation_method" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.aggregationMethod"></a>

- *Type:* str

The method that determines when we consider an aggregation window to be complete so that we can evaluate the signal for incidents.

Default is EVENT_FLOW.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_method | NrqlAlertCondition#aggregation_method}

---

##### `aggregation_timer`<sup>Optional</sup> <a name="aggregation_timer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.aggregationTimer"></a>

- *Type:* str

How long we wait after each data point arrives to make sure we've processed the whole batch.

Use aggregationTimer with the EVENT_TIMER aggregation method.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_timer | NrqlAlertCondition#aggregation_timer}

---

##### `aggregation_window`<sup>Optional</sup> <a name="aggregation_window" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.aggregationWindow"></a>

- *Type:* typing.Union[int, float]

The duration of the time window used to evaluate the NRQL query, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_window | NrqlAlertCondition#aggregation_window}

---

##### `baseline_direction`<sup>Optional</sup> <a name="baseline_direction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.baselineDirection"></a>

- *Type:* str

The baseline direction of a baseline NRQL alert condition. Valid values are: 'LOWER_ONLY', 'UPPER_AND_LOWER', 'UPPER_ONLY' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#baseline_direction | NrqlAlertCondition#baseline_direction}

---

##### `close_violations_on_expiration`<sup>Optional</sup> <a name="close_violations_on_expiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.closeViolationsOnExpiration"></a>

- *Type:* bool | cdktn.IResolvable

Whether to close all open incidents when the signal expires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#close_violations_on_expiration | NrqlAlertCondition#close_violations_on_expiration}

---

##### `critical`<sup>Optional</sup> <a name="critical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.critical"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a>

critical block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#critical | NrqlAlertCondition#critical}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.description"></a>

- *Type:* str

The description of the NRQL alert condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#description | NrqlAlertCondition#description}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether or not to enable the alert condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#enabled | NrqlAlertCondition#enabled}

---

##### `evaluation_delay`<sup>Optional</sup> <a name="evaluation_delay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.evaluationDelay"></a>

- *Type:* typing.Union[int, float]

How long we wait until the signal starts evaluating.

The maximum delay is 7200 seconds (120 minutes). To turn off the delay, set it to 0 or leave it out.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_delay | NrqlAlertCondition#evaluation_delay}

---

##### `expiration_duration`<sup>Optional</sup> <a name="expiration_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.expirationDuration"></a>

- *Type:* typing.Union[int, float]

The amount of time (in seconds) to wait before considering the signal expired.

Must be in the range of 30 to 172800 (inclusive)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#expiration_duration | NrqlAlertCondition#expiration_duration}

---

##### `fill_option`<sup>Optional</sup> <a name="fill_option" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.fillOption"></a>

- *Type:* str

Which strategy to use when filling gaps in the signal.

If static, the 'fill value' will be used for filling gaps in the signal. Valid values are: 'NONE', 'LAST_VALUE', or 'STATIC' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#fill_option | NrqlAlertCondition#fill_option}

---

##### `fill_value`<sup>Optional</sup> <a name="fill_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.fillValue"></a>

- *Type:* typing.Union[int, float]

If using the 'static' fill option, this value will be used for filling gaps in the signal.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#fill_value | NrqlAlertCondition#fill_value}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.id"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id | NrqlAlertCondition#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `ignore_on_expected_termination`<sup>Optional</sup> <a name="ignore_on_expected_termination" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.ignoreOnExpectedTermination"></a>

- *Type:* bool | cdktn.IResolvable

Whether to ignore expected termination of a signal when considering whether to create a loss of signal incident.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#ignore_on_expected_termination | NrqlAlertCondition#ignore_on_expected_termination}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.name"></a>

- *Type:* str

The title of the condition. Required without a template.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name | NrqlAlertCondition#name}

---

##### `nrql`<sup>Optional</sup> <a name="nrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.nrql"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a>

nrql block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#nrql | NrqlAlertCondition#nrql}

---

##### `open_violation_on_expiration`<sup>Optional</sup> <a name="open_violation_on_expiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.openViolationOnExpiration"></a>

- *Type:* bool | cdktn.IResolvable

Whether to create a new incident to capture that the signal expired.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#open_violation_on_expiration | NrqlAlertCondition#open_violation_on_expiration}

---

##### `outlier_configuration`<sup>Optional</sup> <a name="outlier_configuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.outlierConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a>

outlier_configuration block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#outlier_configuration | NrqlAlertCondition#outlier_configuration}

---

##### `runbook_url`<sup>Optional</sup> <a name="runbook_url" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.runbookUrl"></a>

- *Type:* str

Runbook URL to display in notifications.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#runbook_url | NrqlAlertCondition#runbook_url}

---

##### `signal_seasonality`<sup>Optional</sup> <a name="signal_seasonality" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.signalSeasonality"></a>

- *Type:* str

Seasonality under which a condition's signal(s) are evaluated.

Valid values are: 'NEW_RELIC_CALCULATION', 'HOURLY', 'DAILY', 'WEEKLY', or 'NONE'. To have New Relic calculate seasonality automatically, set to 'NEW_RELIC_CALCULATION' (default). To turn off seasonality completely, set to 'NONE'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#signal_seasonality | NrqlAlertCondition#signal_seasonality}

---

##### `slide_by`<sup>Optional</sup> <a name="slide_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.slideBy"></a>

- *Type:* typing.Union[int, float]

The duration of overlapping time windows used to smooth the chart line, in seconds.

Must be a factor of `aggregation_window` and less than the aggregation window. If `aggregation_window` is less than or equal to 3600 seconds, it should be greater or equal to 30 seconds. If `aggregation_window` is greater than 3600 seconds but less than 7200 seconds, it should be greater or equal to `aggregation_window / 120`.  If `aggregation_window` is greater than 7200 seconds, it should be greater or equal to `aggregation_window / 24

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#slide_by | NrqlAlertCondition#slide_by}

---

##### `target_entity`<sup>Optional</sup> <a name="target_entity" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.targetEntity"></a>

- *Type:* str

BETA PREVIEW: the `target_entity` field is in limited release and only enabled for preview on a per-account basis.

* The GUID of the entity explicitly targeted by the condition. Issues triggered by this condition will affect the health status of this entity instead of having the affected entity detected automatically

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#target_entity | NrqlAlertCondition#target_entity}

---

##### `template`<sup>Optional</sup> <a name="template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.template"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a>

template block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#template | NrqlAlertCondition#template}

---

##### `term`<sup>Optional</sup> <a name="term" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.term"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]

term block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#term | NrqlAlertCondition#term}

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.timeouts"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#timeouts | NrqlAlertCondition#timeouts}

---

##### `title_template`<sup>Optional</sup> <a name="title_template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.titleTemplate"></a>

- *Type:* str

This field allows you to create a custom title to be used when incidents are opened by the condition.

Setting this field will override the default title. Must be Handlebars format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#title_template | NrqlAlertCondition#title_template}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.type"></a>

- *Type:* str

The type of NRQL alert condition to create. Valid values are: 'static', 'baseline', 'outlier'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#type | NrqlAlertCondition#type}

---

##### `violation_time_limit`<sup>Optional</sup> <a name="violation_time_limit" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.violationTimeLimit"></a>

- *Type:* str

Sets a time limit, in hours, that will automatically force-close a long-lasting incident after the time limit you select.

Possible values are 'ONE_HOUR', 'TWO_HOURS', 'FOUR_HOURS', 'EIGHT_HOURS', 'TWELVE_HOURS', 'TWENTY_FOUR_HOURS', 'THIRTY_DAYS' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#violation_time_limit | NrqlAlertCondition#violation_time_limit}

---

##### `violation_time_limit_seconds`<sup>Optional</sup> <a name="violation_time_limit_seconds" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.violationTimeLimitSeconds"></a>

- *Type:* typing.Union[int, float]

Sets a time limit, in seconds, that will automatically force-close a long-lasting incident after the time limit you select.

Must be in the range of 300 to 2592000 (inclusive)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#violation_time_limit_seconds | NrqlAlertCondition#violation_time_limit_seconds}

---

##### `warning`<sup>Optional</sup> <a name="warning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.warning"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a>

warning block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#warning | NrqlAlertCondition#warning}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical">put_critical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql">put_nrql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putOutlierConfiguration">put_outlier_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTemplate">put_template</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTerm">put_term</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTimeouts">put_timeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning">put_warning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAccountId">reset_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationDelay">reset_aggregation_delay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationMethod">reset_aggregation_method</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationTimer">reset_aggregation_timer</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationWindow">reset_aggregation_window</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetBaselineDirection">reset_baseline_direction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetCloseViolationsOnExpiration">reset_close_violations_on_expiration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetCritical">reset_critical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetEnabled">reset_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetEvaluationDelay">reset_evaluation_delay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetExpirationDuration">reset_expiration_duration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetFillOption">reset_fill_option</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetFillValue">reset_fill_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetId">reset_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetIgnoreOnExpectedTermination">reset_ignore_on_expected_termination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetNrql">reset_nrql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOpenViolationOnExpiration">reset_open_violation_on_expiration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOutlierConfiguration">reset_outlier_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetRunbookUrl">reset_runbook_url</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetSignalSeasonality">reset_signal_seasonality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetSlideBy">reset_slide_by</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTargetEntity">reset_target_entity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTemplate">reset_template</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTerm">reset_term</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTimeouts">reset_timeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTitleTemplate">reset_title_template</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetType">reset_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetViolationTimeLimit">reset_violation_time_limit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetViolationTimeLimitSeconds">reset_violation_time_limit_seconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetWarning">reset_warning</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_critical` <a name="put_critical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical"></a>

```python
def put_critical(
  disable_event_creation: bool | IResolvable = None,
  disable_health_status_reporting: bool | IResolvable = None,
  duration: typing.Union[int, float] = None,
  operator: str = None,
  prediction: NrqlAlertConditionCriticalPrediction = None,
  threshold: typing.Union[int, float] = None,
  threshold_duration: typing.Union[int, float] = None,
  threshold_generation: NrqlAlertConditionCriticalThresholdGeneration = None,
  threshold_occurrences: str = None,
  time_function: str = None,
  user_defined_threshold: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThreshold] = None
) -> None
```

###### `disable_event_creation`<sup>Optional</sup> <a name="disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.disableEventCreation"></a>

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis.

When set to true, violations will not create events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_event_creation | NrqlAlertCondition#disable_event_creation}

---

###### `disable_health_status_reporting`<sup>Optional</sup> <a name="disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.disableHealthStatusReporting"></a>

- *Type:* bool | cdktn.IResolvable

Violations will not change system health status for this term.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_health_status_reporting | NrqlAlertCondition#disable_health_status_reporting}

---

###### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.duration"></a>

- *Type:* typing.Union[int, float]

In minutes, must be in the range of 1 to 120 (inclusive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#duration | NrqlAlertCondition#duration}

---

###### `operator`<sup>Optional</sup> <a name="operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.operator"></a>

- *Type:* str

One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#operator | NrqlAlertCondition#operator}

---

###### `prediction`<sup>Optional</sup> <a name="prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.prediction"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a>

prediction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prediction | NrqlAlertCondition#prediction}

---

###### `threshold`<sup>Optional</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.threshold"></a>

- *Type:* typing.Union[int, float]

Required without a template. For baseline conditions must be in range [1, 1000].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}

---

###### `threshold_duration`<sup>Optional</sup> <a name="threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.thresholdDuration"></a>

- *Type:* typing.Union[int, float]

The duration, in seconds, that the threshold must violate in order to create an incident.

Value must be a multiple of the 'aggregation_window' (which has a default of 60 seconds). Value must be within 120-86400 seconds for baseline conditions, and within 60-86400 seconds for static conditions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_duration | NrqlAlertCondition#threshold_duration}

---

###### `threshold_generation`<sup>Optional</sup> <a name="threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.thresholdGeneration"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a>

threshold_generation block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_generation | NrqlAlertCondition#threshold_generation}

---

###### `threshold_occurrences`<sup>Optional</sup> <a name="threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.thresholdOccurrences"></a>

- *Type:* str

The criteria for how many data points must be in violation for the specified threshold duration.

Valid values are: 'ALL' or 'AT_LEAST_ONCE' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_occurrences | NrqlAlertCondition#threshold_occurrences}

---

###### `time_function`<sup>Optional</sup> <a name="time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.timeFunction"></a>

- *Type:* str

Valid values are: 'all' or 'any'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#time_function | NrqlAlertCondition#time_function}

---

###### `user_defined_threshold`<sup>Optional</sup> <a name="user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.userDefinedThreshold"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>]

user_defined_threshold block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#user_defined_threshold | NrqlAlertCondition#user_defined_threshold}

---

##### `put_nrql` <a name="put_nrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql"></a>

```python
def put_nrql(
  query: str,
  data_account_id: typing.Union[int, float] = None,
  evaluation_offset: typing.Union[int, float] = None,
  since_value: str = None
) -> None
```

###### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql.parameter.query"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#query | NrqlAlertCondition#query}.

---

###### `data_account_id`<sup>Optional</sup> <a name="data_account_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql.parameter.dataAccountId"></a>

- *Type:* typing.Union[int, float]

The New Relic account ID to use as the basis for the NRQL alert condition's `query`;

will default to `account_id` if unspecified.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#data_account_id | NrqlAlertCondition#data_account_id}

---

###### `evaluation_offset`<sup>Optional</sup> <a name="evaluation_offset" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql.parameter.evaluationOffset"></a>

- *Type:* typing.Union[int, float]

NRQL queries are evaluated in one-minute time windows.

The start time depends on the value you provide in the NRQL condition's `evaluation_offset`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_offset | NrqlAlertCondition#evaluation_offset}

---

###### `since_value`<sup>Optional</sup> <a name="since_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql.parameter.sinceValue"></a>

- *Type:* str

NRQL queries are evaluated in one-minute time windows.

The start time depends on the value you provide in the NRQL condition's `since_value`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#since_value | NrqlAlertCondition#since_value}

---

##### `put_outlier_configuration` <a name="put_outlier_configuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putOutlierConfiguration"></a>

```python
def put_outlier_configuration(
  dbscan: NrqlAlertConditionOutlierConfigurationDbscan
) -> None
```

###### `dbscan`<sup>Required</sup> <a name="dbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putOutlierConfiguration.parameter.dbscan"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a>

dbscan block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#dbscan | NrqlAlertCondition#dbscan}

---

##### `put_template` <a name="put_template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTemplate"></a>

```python
def put_template(
  id: str,
  version: typing.Union[int, float]
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTemplate.parameter.id"></a>

- *Type:* str

The template's id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id | NrqlAlertCondition#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

###### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTemplate.parameter.version"></a>

- *Type:* typing.Union[int, float]

The template revision. Changing it replaces the condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#version | NrqlAlertCondition#version}

---

##### `put_term` <a name="put_term" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTerm"></a>

```python
def put_term(
  value: IResolvable | typing.List[NrqlAlertConditionTerm]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTerm.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]

---

##### `put_timeouts` <a name="put_timeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTimeouts"></a>

```python
def put_timeouts(
  create: str = None
) -> None
```

###### `create`<sup>Optional</sup> <a name="create" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTimeouts.parameter.create"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#create | NrqlAlertCondition#create}.

---

##### `put_warning` <a name="put_warning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning"></a>

```python
def put_warning(
  disable_event_creation: bool | IResolvable = None,
  disable_health_status_reporting: bool | IResolvable = None,
  duration: typing.Union[int, float] = None,
  operator: str = None,
  prediction: NrqlAlertConditionWarningPrediction = None,
  threshold: typing.Union[int, float] = None,
  threshold_duration: typing.Union[int, float] = None,
  threshold_generation: NrqlAlertConditionWarningThresholdGeneration = None,
  threshold_occurrences: str = None,
  time_function: str = None,
  user_defined_threshold: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThreshold] = None
) -> None
```

###### `disable_event_creation`<sup>Optional</sup> <a name="disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.disableEventCreation"></a>

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis.

When set to true, violations will not create events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_event_creation | NrqlAlertCondition#disable_event_creation}

---

###### `disable_health_status_reporting`<sup>Optional</sup> <a name="disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.disableHealthStatusReporting"></a>

- *Type:* bool | cdktn.IResolvable

Violations will not change system health status for this term.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_health_status_reporting | NrqlAlertCondition#disable_health_status_reporting}

---

###### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.duration"></a>

- *Type:* typing.Union[int, float]

In minutes, must be in the range of 1 to 120 (inclusive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#duration | NrqlAlertCondition#duration}

---

###### `operator`<sup>Optional</sup> <a name="operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.operator"></a>

- *Type:* str

One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#operator | NrqlAlertCondition#operator}

---

###### `prediction`<sup>Optional</sup> <a name="prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.prediction"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a>

prediction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prediction | NrqlAlertCondition#prediction}

---

###### `threshold`<sup>Optional</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.threshold"></a>

- *Type:* typing.Union[int, float]

Required without a template. For baseline conditions must be in range [1, 1000].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}

---

###### `threshold_duration`<sup>Optional</sup> <a name="threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.thresholdDuration"></a>

- *Type:* typing.Union[int, float]

The duration, in seconds, that the threshold must violate in order to create an incident.

Value must be a multiple of the 'aggregation_window' (which has a default of 60 seconds). Value must be within 120-86400 seconds for baseline conditions, and within 60-86400 seconds for static conditions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_duration | NrqlAlertCondition#threshold_duration}

---

###### `threshold_generation`<sup>Optional</sup> <a name="threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.thresholdGeneration"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a>

threshold_generation block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_generation | NrqlAlertCondition#threshold_generation}

---

###### `threshold_occurrences`<sup>Optional</sup> <a name="threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.thresholdOccurrences"></a>

- *Type:* str

The criteria for how many data points must be in violation for the specified threshold duration.

Valid values are: 'ALL' or 'AT_LEAST_ONCE' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_occurrences | NrqlAlertCondition#threshold_occurrences}

---

###### `time_function`<sup>Optional</sup> <a name="time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.timeFunction"></a>

- *Type:* str

Valid values are: 'all' or 'any'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#time_function | NrqlAlertCondition#time_function}

---

###### `user_defined_threshold`<sup>Optional</sup> <a name="user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.userDefinedThreshold"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>]

user_defined_threshold block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#user_defined_threshold | NrqlAlertCondition#user_defined_threshold}

---

##### `reset_account_id` <a name="reset_account_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAccountId"></a>

```python
def reset_account_id() -> None
```

##### `reset_aggregation_delay` <a name="reset_aggregation_delay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationDelay"></a>

```python
def reset_aggregation_delay() -> None
```

##### `reset_aggregation_method` <a name="reset_aggregation_method" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationMethod"></a>

```python
def reset_aggregation_method() -> None
```

##### `reset_aggregation_timer` <a name="reset_aggregation_timer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationTimer"></a>

```python
def reset_aggregation_timer() -> None
```

##### `reset_aggregation_window` <a name="reset_aggregation_window" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationWindow"></a>

```python
def reset_aggregation_window() -> None
```

##### `reset_baseline_direction` <a name="reset_baseline_direction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetBaselineDirection"></a>

```python
def reset_baseline_direction() -> None
```

##### `reset_close_violations_on_expiration` <a name="reset_close_violations_on_expiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetCloseViolationsOnExpiration"></a>

```python
def reset_close_violations_on_expiration() -> None
```

##### `reset_critical` <a name="reset_critical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetCritical"></a>

```python
def reset_critical() -> None
```

##### `reset_description` <a name="reset_description" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetEnabled"></a>

```python
def reset_enabled() -> None
```

##### `reset_evaluation_delay` <a name="reset_evaluation_delay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetEvaluationDelay"></a>

```python
def reset_evaluation_delay() -> None
```

##### `reset_expiration_duration` <a name="reset_expiration_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetExpirationDuration"></a>

```python
def reset_expiration_duration() -> None
```

##### `reset_fill_option` <a name="reset_fill_option" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetFillOption"></a>

```python
def reset_fill_option() -> None
```

##### `reset_fill_value` <a name="reset_fill_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetFillValue"></a>

```python
def reset_fill_value() -> None
```

##### `reset_id` <a name="reset_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetId"></a>

```python
def reset_id() -> None
```

##### `reset_ignore_on_expected_termination` <a name="reset_ignore_on_expected_termination" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetIgnoreOnExpectedTermination"></a>

```python
def reset_ignore_on_expected_termination() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_nrql` <a name="reset_nrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetNrql"></a>

```python
def reset_nrql() -> None
```

##### `reset_open_violation_on_expiration` <a name="reset_open_violation_on_expiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOpenViolationOnExpiration"></a>

```python
def reset_open_violation_on_expiration() -> None
```

##### `reset_outlier_configuration` <a name="reset_outlier_configuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOutlierConfiguration"></a>

```python
def reset_outlier_configuration() -> None
```

##### `reset_runbook_url` <a name="reset_runbook_url" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetRunbookUrl"></a>

```python
def reset_runbook_url() -> None
```

##### `reset_signal_seasonality` <a name="reset_signal_seasonality" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetSignalSeasonality"></a>

```python
def reset_signal_seasonality() -> None
```

##### `reset_slide_by` <a name="reset_slide_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetSlideBy"></a>

```python
def reset_slide_by() -> None
```

##### `reset_target_entity` <a name="reset_target_entity" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTargetEntity"></a>

```python
def reset_target_entity() -> None
```

##### `reset_template` <a name="reset_template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTemplate"></a>

```python
def reset_template() -> None
```

##### `reset_term` <a name="reset_term" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTerm"></a>

```python
def reset_term() -> None
```

##### `reset_timeouts` <a name="reset_timeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTimeouts"></a>

```python
def reset_timeouts() -> None
```

##### `reset_title_template` <a name="reset_title_template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTitleTemplate"></a>

```python
def reset_title_template() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetType"></a>

```python
def reset_type() -> None
```

##### `reset_violation_time_limit` <a name="reset_violation_time_limit" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetViolationTimeLimit"></a>

```python
def reset_violation_time_limit() -> None
```

##### `reset_violation_time_limit_seconds` <a name="reset_violation_time_limit_seconds" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetViolationTimeLimitSeconds"></a>

```python
def reset_violation_time_limit_seconds() -> None
```

##### `reset_warning` <a name="reset_warning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetWarning"></a>

```python
def reset_warning() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a NrqlAlertCondition resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isConstruct"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertCondition.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformElement"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertCondition.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformResource"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertCondition.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertCondition.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a NrqlAlertCondition resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the NrqlAlertCondition to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing NrqlAlertCondition that should be imported.

Refer to the {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the NrqlAlertCondition to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.critical">critical</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference">NrqlAlertConditionCriticalOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.entityGuid">entity_guid</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nrql">nrql</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference">NrqlAlertConditionNrqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.outlierConfiguration">outlier_configuration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference">NrqlAlertConditionOutlierConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.template">template</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference">NrqlAlertConditionTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.term">term</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList">NrqlAlertConditionTermList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference">NrqlAlertConditionTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.warning">warning</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference">NrqlAlertConditionWarningOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.accountIdInput">account_id_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationDelayInput">aggregation_delay_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationMethodInput">aggregation_method_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationTimerInput">aggregation_timer_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationWindowInput">aggregation_window_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.baselineDirectionInput">baseline_direction_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.closeViolationsOnExpirationInput">close_violations_on_expiration_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.criticalInput">critical_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.evaluationDelayInput">evaluation_delay_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.expirationDurationInput">expiration_duration_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillOptionInput">fill_option_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillValueInput">fill_value_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.ignoreOnExpectedTerminationInput">ignore_on_expected_termination_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nrqlInput">nrql_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.openViolationOnExpirationInput">open_violation_on_expiration_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.outlierConfigurationInput">outlier_configuration_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.policyIdInput">policy_id_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.runbookUrlInput">runbook_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.signalSeasonalityInput">signal_seasonality_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.slideByInput">slide_by_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.targetEntityInput">target_entity_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.templateInput">template_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.termInput">term_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.timeoutsInput">timeouts_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.titleTemplateInput">title_template_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitInput">violation_time_limit_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitSecondsInput">violation_time_limit_seconds_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.warningInput">warning_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.accountId">account_id</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationDelay">aggregation_delay</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationMethod">aggregation_method</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationTimer">aggregation_timer</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationWindow">aggregation_window</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.baselineDirection">baseline_direction</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.closeViolationsOnExpiration">close_violations_on_expiration</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.evaluationDelay">evaluation_delay</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.expirationDuration">expiration_duration</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillOption">fill_option</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillValue">fill_value</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.ignoreOnExpectedTermination">ignore_on_expected_termination</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.openViolationOnExpiration">open_violation_on_expiration</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.policyId">policy_id</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.runbookUrl">runbook_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.signalSeasonality">signal_seasonality</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.slideBy">slide_by</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.targetEntity">target_entity</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.titleTemplate">title_template</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimit">violation_time_limit</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitSeconds">violation_time_limit_seconds</a></code> | <code>typing.Union[int, float]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `critical`<sup>Required</sup> <a name="critical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.critical"></a>

```python
critical: NrqlAlertConditionCriticalOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference">NrqlAlertConditionCriticalOutputReference</a>

---

##### `entity_guid`<sup>Required</sup> <a name="entity_guid" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.entityGuid"></a>

```python
entity_guid: str
```

- *Type:* str

---

##### `nrql`<sup>Required</sup> <a name="nrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nrql"></a>

```python
nrql: NrqlAlertConditionNrqlOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference">NrqlAlertConditionNrqlOutputReference</a>

---

##### `outlier_configuration`<sup>Required</sup> <a name="outlier_configuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.outlierConfiguration"></a>

```python
outlier_configuration: NrqlAlertConditionOutlierConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference">NrqlAlertConditionOutlierConfigurationOutputReference</a>

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.template"></a>

```python
template: NrqlAlertConditionTemplateOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference">NrqlAlertConditionTemplateOutputReference</a>

---

##### `term`<sup>Required</sup> <a name="term" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.term"></a>

```python
term: NrqlAlertConditionTermList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList">NrqlAlertConditionTermList</a>

---

##### `timeouts`<sup>Required</sup> <a name="timeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.timeouts"></a>

```python
timeouts: NrqlAlertConditionTimeoutsOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference">NrqlAlertConditionTimeoutsOutputReference</a>

---

##### `warning`<sup>Required</sup> <a name="warning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.warning"></a>

```python
warning: NrqlAlertConditionWarningOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference">NrqlAlertConditionWarningOutputReference</a>

---

##### `account_id_input`<sup>Optional</sup> <a name="account_id_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.accountIdInput"></a>

```python
account_id_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `aggregation_delay_input`<sup>Optional</sup> <a name="aggregation_delay_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationDelayInput"></a>

```python
aggregation_delay_input: str
```

- *Type:* str

---

##### `aggregation_method_input`<sup>Optional</sup> <a name="aggregation_method_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationMethodInput"></a>

```python
aggregation_method_input: str
```

- *Type:* str

---

##### `aggregation_timer_input`<sup>Optional</sup> <a name="aggregation_timer_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationTimerInput"></a>

```python
aggregation_timer_input: str
```

- *Type:* str

---

##### `aggregation_window_input`<sup>Optional</sup> <a name="aggregation_window_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationWindowInput"></a>

```python
aggregation_window_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `baseline_direction_input`<sup>Optional</sup> <a name="baseline_direction_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.baselineDirectionInput"></a>

```python
baseline_direction_input: str
```

- *Type:* str

---

##### `close_violations_on_expiration_input`<sup>Optional</sup> <a name="close_violations_on_expiration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.closeViolationsOnExpirationInput"></a>

```python
close_violations_on_expiration_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `critical_input`<sup>Optional</sup> <a name="critical_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.criticalInput"></a>

```python
critical_input: NrqlAlertConditionCritical
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a>

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `evaluation_delay_input`<sup>Optional</sup> <a name="evaluation_delay_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.evaluationDelayInput"></a>

```python
evaluation_delay_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `expiration_duration_input`<sup>Optional</sup> <a name="expiration_duration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.expirationDurationInput"></a>

```python
expiration_duration_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `fill_option_input`<sup>Optional</sup> <a name="fill_option_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillOptionInput"></a>

```python
fill_option_input: str
```

- *Type:* str

---

##### `fill_value_input`<sup>Optional</sup> <a name="fill_value_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillValueInput"></a>

```python
fill_value_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `ignore_on_expected_termination_input`<sup>Optional</sup> <a name="ignore_on_expected_termination_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.ignoreOnExpectedTerminationInput"></a>

```python
ignore_on_expected_termination_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `nrql_input`<sup>Optional</sup> <a name="nrql_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nrqlInput"></a>

```python
nrql_input: NrqlAlertConditionNrql
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a>

---

##### `open_violation_on_expiration_input`<sup>Optional</sup> <a name="open_violation_on_expiration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.openViolationOnExpirationInput"></a>

```python
open_violation_on_expiration_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `outlier_configuration_input`<sup>Optional</sup> <a name="outlier_configuration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.outlierConfigurationInput"></a>

```python
outlier_configuration_input: NrqlAlertConditionOutlierConfiguration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a>

---

##### `policy_id_input`<sup>Optional</sup> <a name="policy_id_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.policyIdInput"></a>

```python
policy_id_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `runbook_url_input`<sup>Optional</sup> <a name="runbook_url_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.runbookUrlInput"></a>

```python
runbook_url_input: str
```

- *Type:* str

---

##### `signal_seasonality_input`<sup>Optional</sup> <a name="signal_seasonality_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.signalSeasonalityInput"></a>

```python
signal_seasonality_input: str
```

- *Type:* str

---

##### `slide_by_input`<sup>Optional</sup> <a name="slide_by_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.slideByInput"></a>

```python
slide_by_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `target_entity_input`<sup>Optional</sup> <a name="target_entity_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.targetEntityInput"></a>

```python
target_entity_input: str
```

- *Type:* str

---

##### `template_input`<sup>Optional</sup> <a name="template_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.templateInput"></a>

```python
template_input: NrqlAlertConditionTemplate
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a>

---

##### `term_input`<sup>Optional</sup> <a name="term_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.termInput"></a>

```python
term_input: IResolvable | typing.List[NrqlAlertConditionTerm]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]

---

##### `timeouts_input`<sup>Optional</sup> <a name="timeouts_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.timeoutsInput"></a>

```python
timeouts_input: IResolvable | NrqlAlertConditionTimeouts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a>

---

##### `title_template_input`<sup>Optional</sup> <a name="title_template_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.titleTemplateInput"></a>

```python
title_template_input: str
```

- *Type:* str

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `violation_time_limit_input`<sup>Optional</sup> <a name="violation_time_limit_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitInput"></a>

```python
violation_time_limit_input: str
```

- *Type:* str

---

##### `violation_time_limit_seconds_input`<sup>Optional</sup> <a name="violation_time_limit_seconds_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitSecondsInput"></a>

```python
violation_time_limit_seconds_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `warning_input`<sup>Optional</sup> <a name="warning_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.warningInput"></a>

```python
warning_input: NrqlAlertConditionWarning
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a>

---

##### `account_id`<sup>Required</sup> <a name="account_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.accountId"></a>

```python
account_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `aggregation_delay`<sup>Required</sup> <a name="aggregation_delay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationDelay"></a>

```python
aggregation_delay: str
```

- *Type:* str

---

##### `aggregation_method`<sup>Required</sup> <a name="aggregation_method" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationMethod"></a>

```python
aggregation_method: str
```

- *Type:* str

---

##### `aggregation_timer`<sup>Required</sup> <a name="aggregation_timer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationTimer"></a>

```python
aggregation_timer: str
```

- *Type:* str

---

##### `aggregation_window`<sup>Required</sup> <a name="aggregation_window" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationWindow"></a>

```python
aggregation_window: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `baseline_direction`<sup>Required</sup> <a name="baseline_direction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.baselineDirection"></a>

```python
baseline_direction: str
```

- *Type:* str

---

##### `close_violations_on_expiration`<sup>Required</sup> <a name="close_violations_on_expiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.closeViolationsOnExpiration"></a>

```python
close_violations_on_expiration: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `evaluation_delay`<sup>Required</sup> <a name="evaluation_delay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.evaluationDelay"></a>

```python
evaluation_delay: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `expiration_duration`<sup>Required</sup> <a name="expiration_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.expirationDuration"></a>

```python
expiration_duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `fill_option`<sup>Required</sup> <a name="fill_option" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillOption"></a>

```python
fill_option: str
```

- *Type:* str

---

##### `fill_value`<sup>Required</sup> <a name="fill_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillValue"></a>

```python
fill_value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `ignore_on_expected_termination`<sup>Required</sup> <a name="ignore_on_expected_termination" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.ignoreOnExpectedTermination"></a>

```python
ignore_on_expected_termination: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `open_violation_on_expiration`<sup>Required</sup> <a name="open_violation_on_expiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.openViolationOnExpiration"></a>

```python
open_violation_on_expiration: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `policy_id`<sup>Required</sup> <a name="policy_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.policyId"></a>

```python
policy_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `runbook_url`<sup>Required</sup> <a name="runbook_url" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.runbookUrl"></a>

```python
runbook_url: str
```

- *Type:* str

---

##### `signal_seasonality`<sup>Required</sup> <a name="signal_seasonality" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.signalSeasonality"></a>

```python
signal_seasonality: str
```

- *Type:* str

---

##### `slide_by`<sup>Required</sup> <a name="slide_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.slideBy"></a>

```python
slide_by: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `target_entity`<sup>Required</sup> <a name="target_entity" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.targetEntity"></a>

```python
target_entity: str
```

- *Type:* str

---

##### `title_template`<sup>Required</sup> <a name="title_template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.titleTemplate"></a>

```python
title_template: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `violation_time_limit`<sup>Required</sup> <a name="violation_time_limit" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimit"></a>

```python
violation_time_limit: str
```

- *Type:* str

---

##### `violation_time_limit_seconds`<sup>Required</sup> <a name="violation_time_limit_seconds" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitSeconds"></a>

```python
violation_time_limit_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### NrqlAlertConditionConfig <a name="NrqlAlertConditionConfig" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  policy_id: typing.Union[int, float],
  account_id: typing.Union[int, float] = None,
  aggregation_delay: str = None,
  aggregation_method: str = None,
  aggregation_timer: str = None,
  aggregation_window: typing.Union[int, float] = None,
  baseline_direction: str = None,
  close_violations_on_expiration: bool | IResolvable = None,
  critical: NrqlAlertConditionCritical = None,
  description: str = None,
  enabled: bool | IResolvable = None,
  evaluation_delay: typing.Union[int, float] = None,
  expiration_duration: typing.Union[int, float] = None,
  fill_option: str = None,
  fill_value: typing.Union[int, float] = None,
  id: str = None,
  ignore_on_expected_termination: bool | IResolvable = None,
  name: str = None,
  nrql: NrqlAlertConditionNrql = None,
  open_violation_on_expiration: bool | IResolvable = None,
  outlier_configuration: NrqlAlertConditionOutlierConfiguration = None,
  runbook_url: str = None,
  signal_seasonality: str = None,
  slide_by: typing.Union[int, float] = None,
  target_entity: str = None,
  template: NrqlAlertConditionTemplate = None,
  term: IResolvable | typing.List[NrqlAlertConditionTerm] = None,
  timeouts: NrqlAlertConditionTimeouts = None,
  title_template: str = None,
  type: str = None,
  violation_time_limit: str = None,
  violation_time_limit_seconds: typing.Union[int, float] = None,
  warning: NrqlAlertConditionWarning = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.policyId">policy_id</a></code> | <code>typing.Union[int, float]</code> | The ID of the policy where this condition should be used. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.accountId">account_id</a></code> | <code>typing.Union[int, float]</code> | The New Relic account ID for managing your NRQL alert conditions. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationDelay">aggregation_delay</a></code> | <code>str</code> | How long we wait for data that belongs in each aggregation window. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationMethod">aggregation_method</a></code> | <code>str</code> | The method that determines when we consider an aggregation window to be complete so that we can evaluate the signal for incidents. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationTimer">aggregation_timer</a></code> | <code>str</code> | How long we wait after each data point arrives to make sure we've processed the whole batch. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationWindow">aggregation_window</a></code> | <code>typing.Union[int, float]</code> | The duration of the time window used to evaluate the NRQL query, in seconds. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.baselineDirection">baseline_direction</a></code> | <code>str</code> | The baseline direction of a baseline NRQL alert condition. Valid values are: 'LOWER_ONLY', 'UPPER_AND_LOWER', 'UPPER_ONLY' (case insensitive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.closeViolationsOnExpiration">close_violations_on_expiration</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to close all open incidents when the signal expires. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.critical">critical</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a></code> | critical block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.description">description</a></code> | <code>str</code> | The description of the NRQL alert condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether or not to enable the alert condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.evaluationDelay">evaluation_delay</a></code> | <code>typing.Union[int, float]</code> | How long we wait until the signal starts evaluating. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.expirationDuration">expiration_duration</a></code> | <code>typing.Union[int, float]</code> | The amount of time (in seconds) to wait before considering the signal expired. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.fillOption">fill_option</a></code> | <code>str</code> | Which strategy to use when filling gaps in the signal. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.fillValue">fill_value</a></code> | <code>typing.Union[int, float]</code> | If using the 'static' fill option, this value will be used for filling gaps in the signal. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id \| NrqlAlertCondition#id}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.ignoreOnExpectedTermination">ignore_on_expected_termination</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to ignore expected termination of a signal when considering whether to create a loss of signal incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.name">name</a></code> | <code>str</code> | The title of the condition. Required without a template. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.nrql">nrql</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a></code> | nrql block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.openViolationOnExpiration">open_violation_on_expiration</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to create a new incident to capture that the signal expired. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.outlierConfiguration">outlier_configuration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a></code> | outlier_configuration block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.runbookUrl">runbook_url</a></code> | <code>str</code> | Runbook URL to display in notifications. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.signalSeasonality">signal_seasonality</a></code> | <code>str</code> | Seasonality under which a condition's signal(s) are evaluated. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.slideBy">slide_by</a></code> | <code>typing.Union[int, float]</code> | The duration of overlapping time windows used to smooth the chart line, in seconds. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.targetEntity">target_entity</a></code> | <code>str</code> | BETA PREVIEW: the `target_entity` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.template">template</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a></code> | template block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.term">term</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]</code> | term block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a></code> | timeouts block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.titleTemplate">title_template</a></code> | <code>str</code> | This field allows you to create a custom title to be used when incidents are opened by the condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.type">type</a></code> | <code>str</code> | The type of NRQL alert condition to create. Valid values are: 'static', 'baseline', 'outlier'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.violationTimeLimit">violation_time_limit</a></code> | <code>str</code> | Sets a time limit, in hours, that will automatically force-close a long-lasting incident after the time limit you select. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.violationTimeLimitSeconds">violation_time_limit_seconds</a></code> | <code>typing.Union[int, float]</code> | Sets a time limit, in seconds, that will automatically force-close a long-lasting incident after the time limit you select. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.warning">warning</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a></code> | warning block. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `policy_id`<sup>Required</sup> <a name="policy_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.policyId"></a>

```python
policy_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The ID of the policy where this condition should be used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#policy_id | NrqlAlertCondition#policy_id}

---

##### `account_id`<sup>Optional</sup> <a name="account_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.accountId"></a>

```python
account_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The New Relic account ID for managing your NRQL alert conditions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#account_id | NrqlAlertCondition#account_id}

---

##### `aggregation_delay`<sup>Optional</sup> <a name="aggregation_delay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationDelay"></a>

```python
aggregation_delay: str
```

- *Type:* str

How long we wait for data that belongs in each aggregation window.

Depending on your data, a longer delay may increase accuracy but delay notifications. Use aggregationDelay with the EVENT_FLOW and CADENCE aggregation methods.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_delay | NrqlAlertCondition#aggregation_delay}

---

##### `aggregation_method`<sup>Optional</sup> <a name="aggregation_method" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationMethod"></a>

```python
aggregation_method: str
```

- *Type:* str

The method that determines when we consider an aggregation window to be complete so that we can evaluate the signal for incidents.

Default is EVENT_FLOW.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_method | NrqlAlertCondition#aggregation_method}

---

##### `aggregation_timer`<sup>Optional</sup> <a name="aggregation_timer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationTimer"></a>

```python
aggregation_timer: str
```

- *Type:* str

How long we wait after each data point arrives to make sure we've processed the whole batch.

Use aggregationTimer with the EVENT_TIMER aggregation method.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_timer | NrqlAlertCondition#aggregation_timer}

---

##### `aggregation_window`<sup>Optional</sup> <a name="aggregation_window" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationWindow"></a>

```python
aggregation_window: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The duration of the time window used to evaluate the NRQL query, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_window | NrqlAlertCondition#aggregation_window}

---

##### `baseline_direction`<sup>Optional</sup> <a name="baseline_direction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.baselineDirection"></a>

```python
baseline_direction: str
```

- *Type:* str

The baseline direction of a baseline NRQL alert condition. Valid values are: 'LOWER_ONLY', 'UPPER_AND_LOWER', 'UPPER_ONLY' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#baseline_direction | NrqlAlertCondition#baseline_direction}

---

##### `close_violations_on_expiration`<sup>Optional</sup> <a name="close_violations_on_expiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.closeViolationsOnExpiration"></a>

```python
close_violations_on_expiration: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to close all open incidents when the signal expires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#close_violations_on_expiration | NrqlAlertCondition#close_violations_on_expiration}

---

##### `critical`<sup>Optional</sup> <a name="critical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.critical"></a>

```python
critical: NrqlAlertConditionCritical
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a>

critical block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#critical | NrqlAlertCondition#critical}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.description"></a>

```python
description: str
```

- *Type:* str

The description of the NRQL alert condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#description | NrqlAlertCondition#description}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether or not to enable the alert condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#enabled | NrqlAlertCondition#enabled}

---

##### `evaluation_delay`<sup>Optional</sup> <a name="evaluation_delay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.evaluationDelay"></a>

```python
evaluation_delay: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

How long we wait until the signal starts evaluating.

The maximum delay is 7200 seconds (120 minutes). To turn off the delay, set it to 0 or leave it out.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_delay | NrqlAlertCondition#evaluation_delay}

---

##### `expiration_duration`<sup>Optional</sup> <a name="expiration_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.expirationDuration"></a>

```python
expiration_duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The amount of time (in seconds) to wait before considering the signal expired.

Must be in the range of 30 to 172800 (inclusive)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#expiration_duration | NrqlAlertCondition#expiration_duration}

---

##### `fill_option`<sup>Optional</sup> <a name="fill_option" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.fillOption"></a>

```python
fill_option: str
```

- *Type:* str

Which strategy to use when filling gaps in the signal.

If static, the 'fill value' will be used for filling gaps in the signal. Valid values are: 'NONE', 'LAST_VALUE', or 'STATIC' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#fill_option | NrqlAlertCondition#fill_option}

---

##### `fill_value`<sup>Optional</sup> <a name="fill_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.fillValue"></a>

```python
fill_value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

If using the 'static' fill option, this value will be used for filling gaps in the signal.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#fill_value | NrqlAlertCondition#fill_value}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id | NrqlAlertCondition#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `ignore_on_expected_termination`<sup>Optional</sup> <a name="ignore_on_expected_termination" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.ignoreOnExpectedTermination"></a>

```python
ignore_on_expected_termination: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to ignore expected termination of a signal when considering whether to create a loss of signal incident.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#ignore_on_expected_termination | NrqlAlertCondition#ignore_on_expected_termination}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The title of the condition. Required without a template.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name | NrqlAlertCondition#name}

---

##### `nrql`<sup>Optional</sup> <a name="nrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.nrql"></a>

```python
nrql: NrqlAlertConditionNrql
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a>

nrql block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#nrql | NrqlAlertCondition#nrql}

---

##### `open_violation_on_expiration`<sup>Optional</sup> <a name="open_violation_on_expiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.openViolationOnExpiration"></a>

```python
open_violation_on_expiration: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to create a new incident to capture that the signal expired.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#open_violation_on_expiration | NrqlAlertCondition#open_violation_on_expiration}

---

##### `outlier_configuration`<sup>Optional</sup> <a name="outlier_configuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.outlierConfiguration"></a>

```python
outlier_configuration: NrqlAlertConditionOutlierConfiguration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a>

outlier_configuration block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#outlier_configuration | NrqlAlertCondition#outlier_configuration}

---

##### `runbook_url`<sup>Optional</sup> <a name="runbook_url" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.runbookUrl"></a>

```python
runbook_url: str
```

- *Type:* str

Runbook URL to display in notifications.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#runbook_url | NrqlAlertCondition#runbook_url}

---

##### `signal_seasonality`<sup>Optional</sup> <a name="signal_seasonality" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.signalSeasonality"></a>

```python
signal_seasonality: str
```

- *Type:* str

Seasonality under which a condition's signal(s) are evaluated.

Valid values are: 'NEW_RELIC_CALCULATION', 'HOURLY', 'DAILY', 'WEEKLY', or 'NONE'. To have New Relic calculate seasonality automatically, set to 'NEW_RELIC_CALCULATION' (default). To turn off seasonality completely, set to 'NONE'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#signal_seasonality | NrqlAlertCondition#signal_seasonality}

---

##### `slide_by`<sup>Optional</sup> <a name="slide_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.slideBy"></a>

```python
slide_by: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The duration of overlapping time windows used to smooth the chart line, in seconds.

Must be a factor of `aggregation_window` and less than the aggregation window. If `aggregation_window` is less than or equal to 3600 seconds, it should be greater or equal to 30 seconds. If `aggregation_window` is greater than 3600 seconds but less than 7200 seconds, it should be greater or equal to `aggregation_window / 120`.  If `aggregation_window` is greater than 7200 seconds, it should be greater or equal to `aggregation_window / 24

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#slide_by | NrqlAlertCondition#slide_by}

---

##### `target_entity`<sup>Optional</sup> <a name="target_entity" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.targetEntity"></a>

```python
target_entity: str
```

- *Type:* str

BETA PREVIEW: the `target_entity` field is in limited release and only enabled for preview on a per-account basis.

* The GUID of the entity explicitly targeted by the condition. Issues triggered by this condition will affect the health status of this entity instead of having the affected entity detected automatically

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#target_entity | NrqlAlertCondition#target_entity}

---

##### `template`<sup>Optional</sup> <a name="template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.template"></a>

```python
template: NrqlAlertConditionTemplate
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a>

template block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#template | NrqlAlertCondition#template}

---

##### `term`<sup>Optional</sup> <a name="term" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.term"></a>

```python
term: IResolvable | typing.List[NrqlAlertConditionTerm]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]

term block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#term | NrqlAlertCondition#term}

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.timeouts"></a>

```python
timeouts: NrqlAlertConditionTimeouts
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#timeouts | NrqlAlertCondition#timeouts}

---

##### `title_template`<sup>Optional</sup> <a name="title_template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.titleTemplate"></a>

```python
title_template: str
```

- *Type:* str

This field allows you to create a custom title to be used when incidents are opened by the condition.

Setting this field will override the default title. Must be Handlebars format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#title_template | NrqlAlertCondition#title_template}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.type"></a>

```python
type: str
```

- *Type:* str

The type of NRQL alert condition to create. Valid values are: 'static', 'baseline', 'outlier'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#type | NrqlAlertCondition#type}

---

##### `violation_time_limit`<sup>Optional</sup> <a name="violation_time_limit" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.violationTimeLimit"></a>

```python
violation_time_limit: str
```

- *Type:* str

Sets a time limit, in hours, that will automatically force-close a long-lasting incident after the time limit you select.

Possible values are 'ONE_HOUR', 'TWO_HOURS', 'FOUR_HOURS', 'EIGHT_HOURS', 'TWELVE_HOURS', 'TWENTY_FOUR_HOURS', 'THIRTY_DAYS' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#violation_time_limit | NrqlAlertCondition#violation_time_limit}

---

##### `violation_time_limit_seconds`<sup>Optional</sup> <a name="violation_time_limit_seconds" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.violationTimeLimitSeconds"></a>

```python
violation_time_limit_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Sets a time limit, in seconds, that will automatically force-close a long-lasting incident after the time limit you select.

Must be in the range of 300 to 2592000 (inclusive)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#violation_time_limit_seconds | NrqlAlertCondition#violation_time_limit_seconds}

---

##### `warning`<sup>Optional</sup> <a name="warning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.warning"></a>

```python
warning: NrqlAlertConditionWarning
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a>

warning block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#warning | NrqlAlertCondition#warning}

---

### NrqlAlertConditionCritical <a name="NrqlAlertConditionCritical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCritical(
  disable_event_creation: bool | IResolvable = None,
  disable_health_status_reporting: bool | IResolvable = None,
  duration: typing.Union[int, float] = None,
  operator: str = None,
  prediction: NrqlAlertConditionCriticalPrediction = None,
  threshold: typing.Union[int, float] = None,
  threshold_duration: typing.Union[int, float] = None,
  threshold_generation: NrqlAlertConditionCriticalThresholdGeneration = None,
  threshold_occurrences: str = None,
  time_function: str = None,
  user_defined_threshold: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThreshold] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.disableEventCreation">disable_event_creation</a></code> | <code>bool \| cdktn.IResolvable</code> | BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.disableHealthStatusReporting">disable_health_status_reporting</a></code> | <code>bool \| cdktn.IResolvable</code> | Violations will not change system health status for this term. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.duration">duration</a></code> | <code>typing.Union[int, float]</code> | In minutes, must be in the range of 1 to 120 (inclusive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.operator">operator</a></code> | <code>str</code> | One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.prediction">prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a></code> | prediction block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | Required without a template. For baseline conditions must be in range [1, 1000]. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdDuration">threshold_duration</a></code> | <code>typing.Union[int, float]</code> | The duration, in seconds, that the threshold must violate in order to create an incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdGeneration">threshold_generation</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a></code> | threshold_generation block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdOccurrences">threshold_occurrences</a></code> | <code>str</code> | The criteria for how many data points must be in violation for the specified threshold duration. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.timeFunction">time_function</a></code> | <code>str</code> | Valid values are: 'all' or 'any'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.userDefinedThreshold">user_defined_threshold</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>]</code> | user_defined_threshold block. |

---

##### `disable_event_creation`<sup>Optional</sup> <a name="disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.disableEventCreation"></a>

```python
disable_event_creation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis.

When set to true, violations will not create events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_event_creation | NrqlAlertCondition#disable_event_creation}

---

##### `disable_health_status_reporting`<sup>Optional</sup> <a name="disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.disableHealthStatusReporting"></a>

```python
disable_health_status_reporting: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Violations will not change system health status for this term.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_health_status_reporting | NrqlAlertCondition#disable_health_status_reporting}

---

##### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.duration"></a>

```python
duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

In minutes, must be in the range of 1 to 120 (inclusive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#duration | NrqlAlertCondition#duration}

---

##### `operator`<sup>Optional</sup> <a name="operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.operator"></a>

```python
operator: str
```

- *Type:* str

One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#operator | NrqlAlertCondition#operator}

---

##### `prediction`<sup>Optional</sup> <a name="prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.prediction"></a>

```python
prediction: NrqlAlertConditionCriticalPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a>

prediction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prediction | NrqlAlertCondition#prediction}

---

##### `threshold`<sup>Optional</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Required without a template. For baseline conditions must be in range [1, 1000].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}

---

##### `threshold_duration`<sup>Optional</sup> <a name="threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdDuration"></a>

```python
threshold_duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The duration, in seconds, that the threshold must violate in order to create an incident.

Value must be a multiple of the 'aggregation_window' (which has a default of 60 seconds). Value must be within 120-86400 seconds for baseline conditions, and within 60-86400 seconds for static conditions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_duration | NrqlAlertCondition#threshold_duration}

---

##### `threshold_generation`<sup>Optional</sup> <a name="threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdGeneration"></a>

```python
threshold_generation: NrqlAlertConditionCriticalThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a>

threshold_generation block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_generation | NrqlAlertCondition#threshold_generation}

---

##### `threshold_occurrences`<sup>Optional</sup> <a name="threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdOccurrences"></a>

```python
threshold_occurrences: str
```

- *Type:* str

The criteria for how many data points must be in violation for the specified threshold duration.

Valid values are: 'ALL' or 'AT_LEAST_ONCE' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_occurrences | NrqlAlertCondition#threshold_occurrences}

---

##### `time_function`<sup>Optional</sup> <a name="time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.timeFunction"></a>

```python
time_function: str
```

- *Type:* str

Valid values are: 'all' or 'any'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#time_function | NrqlAlertCondition#time_function}

---

##### `user_defined_threshold`<sup>Optional</sup> <a name="user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.userDefinedThreshold"></a>

```python
user_defined_threshold: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThreshold]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>]

user_defined_threshold block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#user_defined_threshold | NrqlAlertCondition#user_defined_threshold}

---

### NrqlAlertConditionCriticalPrediction <a name="NrqlAlertConditionCriticalPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalPrediction(
  predict_by: typing.Union[int, float] = None,
  prefer_prediction_violation: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.property.predictBy">predict_by</a></code> | <code>typing.Union[int, float]</code> | BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.property.preferPredictionViolation">prefer_prediction_violation</a></code> | <code>bool \| cdktn.IResolvable</code> | BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis. |

---

##### `predict_by`<sup>Optional</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.property.predictBy"></a>

```python
predict_by: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

##### `prefer_prediction_violation`<sup>Optional</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.property.preferPredictionViolation"></a>

```python
prefer_prediction_violation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

### NrqlAlertConditionCriticalThresholdGeneration <a name="NrqlAlertConditionCriticalThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration(
  max_value: str = None,
  min_value: str = None,
  multiplier: str = None,
  threshold_scope: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.maxValue">max_value</a></code> | <code>str</code> | The highest threshold generation may produce. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.minValue">min_value</a></code> | <code>str</code> | The lowest threshold generation may produce. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.multiplier">multiplier</a></code> | <code>str</code> | Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.thresholdScope">threshold_scope</a></code> | <code>typing.List[str]</code> | Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query. |

---

##### `max_value`<sup>Optional</sup> <a name="max_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.maxValue"></a>

```python
max_value: str
```

- *Type:* str

The highest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#max_value | NrqlAlertCondition#max_value}

---

##### `min_value`<sup>Optional</sup> <a name="min_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.minValue"></a>

```python
min_value: str
```

- *Type:* str

The lowest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#min_value | NrqlAlertCondition#min_value}

---

##### `multiplier`<sup>Optional</sup> <a name="multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.multiplier"></a>

```python
multiplier: str
```

- *Type:* str

Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#multiplier | NrqlAlertCondition#multiplier}

---

##### `threshold_scope`<sup>Optional</sup> <a name="threshold_scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.thresholdScope"></a>

```python
threshold_scope: typing.List[str]
```

- *Type:* typing.List[str]

Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_scope | NrqlAlertCondition#threshold_scope}

---

### NrqlAlertConditionCriticalUserDefinedThreshold <a name="NrqlAlertConditionCriticalUserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold(
  facet: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThresholdFacet],
  threshold: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.property.facet">facet</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a>]</code> | facet block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold \| NrqlAlertCondition#threshold}. |

---

##### `facet`<sup>Required</sup> <a name="facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.property.facet"></a>

```python
facet: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThresholdFacet]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a>]

facet block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#facet | NrqlAlertCondition#facet}

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}.

---

### NrqlAlertConditionCriticalUserDefinedThresholdFacet <a name="NrqlAlertConditionCriticalUserDefinedThresholdFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet(
  name: str,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name \| NrqlAlertCondition#name}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#value \| NrqlAlertCondition#value}. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name | NrqlAlertCondition#name}.

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#value | NrqlAlertCondition#value}.

---

### NrqlAlertConditionNrql <a name="NrqlAlertConditionNrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionNrql(
  query: str,
  data_account_id: typing.Union[int, float] = None,
  evaluation_offset: typing.Union[int, float] = None,
  since_value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.query">query</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#query \| NrqlAlertCondition#query}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.dataAccountId">data_account_id</a></code> | <code>typing.Union[int, float]</code> | The New Relic account ID to use as the basis for the NRQL alert condition's `query`; |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.evaluationOffset">evaluation_offset</a></code> | <code>typing.Union[int, float]</code> | NRQL queries are evaluated in one-minute time windows. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.sinceValue">since_value</a></code> | <code>str</code> | NRQL queries are evaluated in one-minute time windows. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.query"></a>

```python
query: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#query | NrqlAlertCondition#query}.

---

##### `data_account_id`<sup>Optional</sup> <a name="data_account_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.dataAccountId"></a>

```python
data_account_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The New Relic account ID to use as the basis for the NRQL alert condition's `query`;

will default to `account_id` if unspecified.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#data_account_id | NrqlAlertCondition#data_account_id}

---

##### `evaluation_offset`<sup>Optional</sup> <a name="evaluation_offset" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.evaluationOffset"></a>

```python
evaluation_offset: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

NRQL queries are evaluated in one-minute time windows.

The start time depends on the value you provide in the NRQL condition's `evaluation_offset`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_offset | NrqlAlertCondition#evaluation_offset}

---

##### `since_value`<sup>Optional</sup> <a name="since_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.sinceValue"></a>

```python
since_value: str
```

- *Type:* str

NRQL queries are evaluated in one-minute time windows.

The start time depends on the value you provide in the NRQL condition's `since_value`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#since_value | NrqlAlertCondition#since_value}

---

### NrqlAlertConditionOutlierConfiguration <a name="NrqlAlertConditionOutlierConfiguration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration(
  dbscan: NrqlAlertConditionOutlierConfigurationDbscan
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration.property.dbscan">dbscan</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a></code> | dbscan block. |

---

##### `dbscan`<sup>Required</sup> <a name="dbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration.property.dbscan"></a>

```python
dbscan: NrqlAlertConditionOutlierConfigurationDbscan
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a>

dbscan block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#dbscan | NrqlAlertCondition#dbscan}

---

### NrqlAlertConditionOutlierConfigurationDbscan <a name="NrqlAlertConditionOutlierConfigurationDbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan(
  epsilon: typing.Union[int, float],
  minimum_points: typing.Union[int, float],
  evaluation_group_facet: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.epsilon">epsilon</a></code> | <code>typing.Union[int, float]</code> | BETA PREVIEW: the `epsilon` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.minimumPoints">minimum_points</a></code> | <code>typing.Union[int, float]</code> | BETA PREVIEW: the `minimum_points` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.evaluationGroupFacet">evaluation_group_facet</a></code> | <code>str</code> | BETA PREVIEW: the `evaluation_group_facet` field is in limited release and only enabled for preview on a per-account basis. |

---

##### `epsilon`<sup>Required</sup> <a name="epsilon" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.epsilon"></a>

```python
epsilon: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `epsilon` field is in limited release and only enabled for preview on a per-account basis.

* Radius (distance threshold) for DBSCAN in the units of the query result. Smaller values tighten clusters; larger values broaden them. Must be > 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#epsilon | NrqlAlertCondition#epsilon}

---

##### `minimum_points`<sup>Required</sup> <a name="minimum_points" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.minimumPoints"></a>

```python
minimum_points: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `minimum_points` field is in limited release and only enabled for preview on a per-account basis.

* Minimum number of neighboring points needed to form a cluster. Must be >= 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#minimum_points | NrqlAlertCondition#minimum_points}

---

##### `evaluation_group_facet`<sup>Optional</sup> <a name="evaluation_group_facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.evaluationGroupFacet"></a>

```python
evaluation_group_facet: str
```

- *Type:* str

BETA PREVIEW: the `evaluation_group_facet` field is in limited release and only enabled for preview on a per-account basis.

* Optional NRQL facet attribute used to segment data into groups (e.g. `host`, `region`) before running outlier detection. Omit to evaluate all results together.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_group_facet | NrqlAlertCondition#evaluation_group_facet}

---

### NrqlAlertConditionTemplate <a name="NrqlAlertConditionTemplate" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTemplate(
  id: str,
  version: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.property.id">id</a></code> | <code>str</code> | The template's id. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.property.version">version</a></code> | <code>typing.Union[int, float]</code> | The template revision. Changing it replaces the condition. |

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.property.id"></a>

```python
id: str
```

- *Type:* str

The template's id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id | NrqlAlertCondition#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.property.version"></a>

```python
version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The template revision. Changing it replaces the condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#version | NrqlAlertCondition#version}

---

### NrqlAlertConditionTerm <a name="NrqlAlertConditionTerm" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTerm(
  threshold: typing.Union[int, float],
  disable_event_creation: bool | IResolvable = None,
  disable_health_status_reporting: bool | IResolvable = None,
  duration: typing.Union[int, float] = None,
  operator: str = None,
  prediction: NrqlAlertConditionTermPrediction = None,
  priority: str = None,
  threshold_duration: typing.Union[int, float] = None,
  threshold_occurrences: str = None,
  time_function: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | Required without a template. For baseline conditions must be in range [1, 1000]. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.disableEventCreation">disable_event_creation</a></code> | <code>bool \| cdktn.IResolvable</code> | BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.disableHealthStatusReporting">disable_health_status_reporting</a></code> | <code>bool \| cdktn.IResolvable</code> | Violations will not change system health status for this term. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.duration">duration</a></code> | <code>typing.Union[int, float]</code> | In minutes, must be in the range of 1 to 120 (inclusive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.operator">operator</a></code> | <code>str</code> | One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.prediction">prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a></code> | prediction block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.priority">priority</a></code> | <code>str</code> | One of (critical, warning). Defaults to 'critical'. At least one condition term must have priority set to 'critical'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.thresholdDuration">threshold_duration</a></code> | <code>typing.Union[int, float]</code> | The duration, in seconds, that the threshold must violate in order to create an incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.thresholdOccurrences">threshold_occurrences</a></code> | <code>str</code> | The criteria for how many data points must be in violation for the specified threshold duration. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.timeFunction">time_function</a></code> | <code>str</code> | Valid values are: 'all' or 'any'. |

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Required without a template. For baseline conditions must be in range [1, 1000].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}

---

##### `disable_event_creation`<sup>Optional</sup> <a name="disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.disableEventCreation"></a>

```python
disable_event_creation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis.

When set to true, violations will not create events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_event_creation | NrqlAlertCondition#disable_event_creation}

---

##### `disable_health_status_reporting`<sup>Optional</sup> <a name="disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.disableHealthStatusReporting"></a>

```python
disable_health_status_reporting: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Violations will not change system health status for this term.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_health_status_reporting | NrqlAlertCondition#disable_health_status_reporting}

---

##### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.duration"></a>

```python
duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

In minutes, must be in the range of 1 to 120 (inclusive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#duration | NrqlAlertCondition#duration}

---

##### `operator`<sup>Optional</sup> <a name="operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.operator"></a>

```python
operator: str
```

- *Type:* str

One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#operator | NrqlAlertCondition#operator}

---

##### `prediction`<sup>Optional</sup> <a name="prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.prediction"></a>

```python
prediction: NrqlAlertConditionTermPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a>

prediction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prediction | NrqlAlertCondition#prediction}

---

##### `priority`<sup>Optional</sup> <a name="priority" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.priority"></a>

```python
priority: str
```

- *Type:* str

One of (critical, warning). Defaults to 'critical'. At least one condition term must have priority set to 'critical'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#priority | NrqlAlertCondition#priority}

---

##### `threshold_duration`<sup>Optional</sup> <a name="threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.thresholdDuration"></a>

```python
threshold_duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The duration, in seconds, that the threshold must violate in order to create an incident.

Value must be a multiple of the 'aggregation_window' (which has a default of 60 seconds). Value must be within 120-86400 seconds for baseline conditions, and within 60-86400 seconds for static conditions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_duration | NrqlAlertCondition#threshold_duration}

---

##### `threshold_occurrences`<sup>Optional</sup> <a name="threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.thresholdOccurrences"></a>

```python
threshold_occurrences: str
```

- *Type:* str

The criteria for how many data points must be in violation for the specified threshold duration.

Valid values are: 'ALL' or 'AT_LEAST_ONCE' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_occurrences | NrqlAlertCondition#threshold_occurrences}

---

##### `time_function`<sup>Optional</sup> <a name="time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.timeFunction"></a>

```python
time_function: str
```

- *Type:* str

Valid values are: 'all' or 'any'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#time_function | NrqlAlertCondition#time_function}

---

### NrqlAlertConditionTermPrediction <a name="NrqlAlertConditionTermPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTermPrediction(
  predict_by: typing.Union[int, float] = None,
  prefer_prediction_violation: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.property.predictBy">predict_by</a></code> | <code>typing.Union[int, float]</code> | BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.property.preferPredictionViolation">prefer_prediction_violation</a></code> | <code>bool \| cdktn.IResolvable</code> | BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis. |

---

##### `predict_by`<sup>Optional</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.property.predictBy"></a>

```python
predict_by: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

##### `prefer_prediction_violation`<sup>Optional</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.property.preferPredictionViolation"></a>

```python
prefer_prediction_violation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

### NrqlAlertConditionTimeouts <a name="NrqlAlertConditionTimeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTimeouts(
  create: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts.property.create">create</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#create \| NrqlAlertCondition#create}. |

---

##### `create`<sup>Optional</sup> <a name="create" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts.property.create"></a>

```python
create: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#create | NrqlAlertCondition#create}.

---

### NrqlAlertConditionWarning <a name="NrqlAlertConditionWarning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarning(
  disable_event_creation: bool | IResolvable = None,
  disable_health_status_reporting: bool | IResolvable = None,
  duration: typing.Union[int, float] = None,
  operator: str = None,
  prediction: NrqlAlertConditionWarningPrediction = None,
  threshold: typing.Union[int, float] = None,
  threshold_duration: typing.Union[int, float] = None,
  threshold_generation: NrqlAlertConditionWarningThresholdGeneration = None,
  threshold_occurrences: str = None,
  time_function: str = None,
  user_defined_threshold: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThreshold] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.disableEventCreation">disable_event_creation</a></code> | <code>bool \| cdktn.IResolvable</code> | BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.disableHealthStatusReporting">disable_health_status_reporting</a></code> | <code>bool \| cdktn.IResolvable</code> | Violations will not change system health status for this term. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.duration">duration</a></code> | <code>typing.Union[int, float]</code> | In minutes, must be in the range of 1 to 120 (inclusive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.operator">operator</a></code> | <code>str</code> | One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.prediction">prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a></code> | prediction block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | Required without a template. For baseline conditions must be in range [1, 1000]. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdDuration">threshold_duration</a></code> | <code>typing.Union[int, float]</code> | The duration, in seconds, that the threshold must violate in order to create an incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdGeneration">threshold_generation</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a></code> | threshold_generation block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdOccurrences">threshold_occurrences</a></code> | <code>str</code> | The criteria for how many data points must be in violation for the specified threshold duration. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.timeFunction">time_function</a></code> | <code>str</code> | Valid values are: 'all' or 'any'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.userDefinedThreshold">user_defined_threshold</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>]</code> | user_defined_threshold block. |

---

##### `disable_event_creation`<sup>Optional</sup> <a name="disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.disableEventCreation"></a>

```python
disable_event_creation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis.

When set to true, violations will not create events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_event_creation | NrqlAlertCondition#disable_event_creation}

---

##### `disable_health_status_reporting`<sup>Optional</sup> <a name="disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.disableHealthStatusReporting"></a>

```python
disable_health_status_reporting: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Violations will not change system health status for this term.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_health_status_reporting | NrqlAlertCondition#disable_health_status_reporting}

---

##### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.duration"></a>

```python
duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

In minutes, must be in the range of 1 to 120 (inclusive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#duration | NrqlAlertCondition#duration}

---

##### `operator`<sup>Optional</sup> <a name="operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.operator"></a>

```python
operator: str
```

- *Type:* str

One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#operator | NrqlAlertCondition#operator}

---

##### `prediction`<sup>Optional</sup> <a name="prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.prediction"></a>

```python
prediction: NrqlAlertConditionWarningPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a>

prediction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prediction | NrqlAlertCondition#prediction}

---

##### `threshold`<sup>Optional</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Required without a template. For baseline conditions must be in range [1, 1000].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}

---

##### `threshold_duration`<sup>Optional</sup> <a name="threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdDuration"></a>

```python
threshold_duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The duration, in seconds, that the threshold must violate in order to create an incident.

Value must be a multiple of the 'aggregation_window' (which has a default of 60 seconds). Value must be within 120-86400 seconds for baseline conditions, and within 60-86400 seconds for static conditions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_duration | NrqlAlertCondition#threshold_duration}

---

##### `threshold_generation`<sup>Optional</sup> <a name="threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdGeneration"></a>

```python
threshold_generation: NrqlAlertConditionWarningThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a>

threshold_generation block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_generation | NrqlAlertCondition#threshold_generation}

---

##### `threshold_occurrences`<sup>Optional</sup> <a name="threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdOccurrences"></a>

```python
threshold_occurrences: str
```

- *Type:* str

The criteria for how many data points must be in violation for the specified threshold duration.

Valid values are: 'ALL' or 'AT_LEAST_ONCE' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_occurrences | NrqlAlertCondition#threshold_occurrences}

---

##### `time_function`<sup>Optional</sup> <a name="time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.timeFunction"></a>

```python
time_function: str
```

- *Type:* str

Valid values are: 'all' or 'any'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#time_function | NrqlAlertCondition#time_function}

---

##### `user_defined_threshold`<sup>Optional</sup> <a name="user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.userDefinedThreshold"></a>

```python
user_defined_threshold: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThreshold]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>]

user_defined_threshold block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#user_defined_threshold | NrqlAlertCondition#user_defined_threshold}

---

### NrqlAlertConditionWarningPrediction <a name="NrqlAlertConditionWarningPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningPrediction(
  predict_by: typing.Union[int, float] = None,
  prefer_prediction_violation: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.property.predictBy">predict_by</a></code> | <code>typing.Union[int, float]</code> | BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.property.preferPredictionViolation">prefer_prediction_violation</a></code> | <code>bool \| cdktn.IResolvable</code> | BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis. |

---

##### `predict_by`<sup>Optional</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.property.predictBy"></a>

```python
predict_by: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

##### `prefer_prediction_violation`<sup>Optional</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.property.preferPredictionViolation"></a>

```python
prefer_prediction_violation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

### NrqlAlertConditionWarningThresholdGeneration <a name="NrqlAlertConditionWarningThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration(
  max_value: str = None,
  min_value: str = None,
  multiplier: str = None,
  threshold_scope: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.maxValue">max_value</a></code> | <code>str</code> | The highest threshold generation may produce. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.minValue">min_value</a></code> | <code>str</code> | The lowest threshold generation may produce. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.multiplier">multiplier</a></code> | <code>str</code> | Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.thresholdScope">threshold_scope</a></code> | <code>typing.List[str]</code> | Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query. |

---

##### `max_value`<sup>Optional</sup> <a name="max_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.maxValue"></a>

```python
max_value: str
```

- *Type:* str

The highest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#max_value | NrqlAlertCondition#max_value}

---

##### `min_value`<sup>Optional</sup> <a name="min_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.minValue"></a>

```python
min_value: str
```

- *Type:* str

The lowest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#min_value | NrqlAlertCondition#min_value}

---

##### `multiplier`<sup>Optional</sup> <a name="multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.multiplier"></a>

```python
multiplier: str
```

- *Type:* str

Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#multiplier | NrqlAlertCondition#multiplier}

---

##### `threshold_scope`<sup>Optional</sup> <a name="threshold_scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.thresholdScope"></a>

```python
threshold_scope: typing.List[str]
```

- *Type:* typing.List[str]

Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_scope | NrqlAlertCondition#threshold_scope}

---

### NrqlAlertConditionWarningUserDefinedThreshold <a name="NrqlAlertConditionWarningUserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold(
  facet: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThresholdFacet],
  threshold: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.property.facet">facet</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a>]</code> | facet block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold \| NrqlAlertCondition#threshold}. |

---

##### `facet`<sup>Required</sup> <a name="facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.property.facet"></a>

```python
facet: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThresholdFacet]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a>]

facet block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#facet | NrqlAlertCondition#facet}

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}.

---

### NrqlAlertConditionWarningUserDefinedThresholdFacet <a name="NrqlAlertConditionWarningUserDefinedThresholdFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet(
  name: str,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name \| NrqlAlertCondition#name}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#value \| NrqlAlertCondition#value}. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name | NrqlAlertCondition#name}.

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#value | NrqlAlertCondition#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### NrqlAlertConditionCriticalOutputReference <a name="NrqlAlertConditionCriticalOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putPrediction">put_prediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration">put_threshold_generation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putUserDefinedThreshold">put_user_defined_threshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDisableEventCreation">reset_disable_event_creation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDisableHealthStatusReporting">reset_disable_health_status_reporting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDuration">reset_duration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetOperator">reset_operator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetPrediction">reset_prediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThreshold">reset_threshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdDuration">reset_threshold_duration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdGeneration">reset_threshold_generation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdOccurrences">reset_threshold_occurrences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetTimeFunction">reset_time_function</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetUserDefinedThreshold">reset_user_defined_threshold</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_prediction` <a name="put_prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putPrediction"></a>

```python
def put_prediction(
  predict_by: typing.Union[int, float] = None,
  prefer_prediction_violation: bool | IResolvable = None
) -> None
```

###### `predict_by`<sup>Optional</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putPrediction.parameter.predictBy"></a>

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

###### `prefer_prediction_violation`<sup>Optional</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putPrediction.parameter.preferPredictionViolation"></a>

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

##### `put_threshold_generation` <a name="put_threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration"></a>

```python
def put_threshold_generation(
  max_value: str = None,
  min_value: str = None,
  multiplier: str = None,
  threshold_scope: typing.List[str] = None
) -> None
```

###### `max_value`<sup>Optional</sup> <a name="max_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration.parameter.maxValue"></a>

- *Type:* str

The highest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#max_value | NrqlAlertCondition#max_value}

---

###### `min_value`<sup>Optional</sup> <a name="min_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration.parameter.minValue"></a>

- *Type:* str

The lowest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#min_value | NrqlAlertCondition#min_value}

---

###### `multiplier`<sup>Optional</sup> <a name="multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration.parameter.multiplier"></a>

- *Type:* str

Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#multiplier | NrqlAlertCondition#multiplier}

---

###### `threshold_scope`<sup>Optional</sup> <a name="threshold_scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration.parameter.thresholdScope"></a>

- *Type:* typing.List[str]

Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_scope | NrqlAlertCondition#threshold_scope}

---

##### `put_user_defined_threshold` <a name="put_user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putUserDefinedThreshold"></a>

```python
def put_user_defined_threshold(
  value: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThreshold]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putUserDefinedThreshold.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>]

---

##### `reset_disable_event_creation` <a name="reset_disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDisableEventCreation"></a>

```python
def reset_disable_event_creation() -> None
```

##### `reset_disable_health_status_reporting` <a name="reset_disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDisableHealthStatusReporting"></a>

```python
def reset_disable_health_status_reporting() -> None
```

##### `reset_duration` <a name="reset_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDuration"></a>

```python
def reset_duration() -> None
```

##### `reset_operator` <a name="reset_operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetOperator"></a>

```python
def reset_operator() -> None
```

##### `reset_prediction` <a name="reset_prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetPrediction"></a>

```python
def reset_prediction() -> None
```

##### `reset_threshold` <a name="reset_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThreshold"></a>

```python
def reset_threshold() -> None
```

##### `reset_threshold_duration` <a name="reset_threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdDuration"></a>

```python
def reset_threshold_duration() -> None
```

##### `reset_threshold_generation` <a name="reset_threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdGeneration"></a>

```python
def reset_threshold_generation() -> None
```

##### `reset_threshold_occurrences` <a name="reset_threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdOccurrences"></a>

```python
def reset_threshold_occurrences() -> None
```

##### `reset_time_function` <a name="reset_time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetTimeFunction"></a>

```python
def reset_time_function() -> None
```

##### `reset_user_defined_threshold` <a name="reset_user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetUserDefinedThreshold"></a>

```python
def reset_user_defined_threshold() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.prediction">prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference">NrqlAlertConditionCriticalPredictionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdGeneration">threshold_generation</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference">NrqlAlertConditionCriticalThresholdGenerationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.userDefinedThreshold">user_defined_threshold</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList">NrqlAlertConditionCriticalUserDefinedThresholdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableEventCreationInput">disable_event_creation_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableHealthStatusReportingInput">disable_health_status_reporting_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.durationInput">duration_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.operatorInput">operator_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.predictionInput">prediction_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdDurationInput">threshold_duration_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdGenerationInput">threshold_generation_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdInput">threshold_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdOccurrencesInput">threshold_occurrences_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.timeFunctionInput">time_function_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.userDefinedThresholdInput">user_defined_threshold_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableEventCreation">disable_event_creation</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableHealthStatusReporting">disable_health_status_reporting</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.duration">duration</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.operator">operator</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdDuration">threshold_duration</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdOccurrences">threshold_occurrences</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.timeFunction">time_function</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `prediction`<sup>Required</sup> <a name="prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.prediction"></a>

```python
prediction: NrqlAlertConditionCriticalPredictionOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference">NrqlAlertConditionCriticalPredictionOutputReference</a>

---

##### `threshold_generation`<sup>Required</sup> <a name="threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdGeneration"></a>

```python
threshold_generation: NrqlAlertConditionCriticalThresholdGenerationOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference">NrqlAlertConditionCriticalThresholdGenerationOutputReference</a>

---

##### `user_defined_threshold`<sup>Required</sup> <a name="user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.userDefinedThreshold"></a>

```python
user_defined_threshold: NrqlAlertConditionCriticalUserDefinedThresholdList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList">NrqlAlertConditionCriticalUserDefinedThresholdList</a>

---

##### `disable_event_creation_input`<sup>Optional</sup> <a name="disable_event_creation_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableEventCreationInput"></a>

```python
disable_event_creation_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `disable_health_status_reporting_input`<sup>Optional</sup> <a name="disable_health_status_reporting_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableHealthStatusReportingInput"></a>

```python
disable_health_status_reporting_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `duration_input`<sup>Optional</sup> <a name="duration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.durationInput"></a>

```python
duration_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `operator_input`<sup>Optional</sup> <a name="operator_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.operatorInput"></a>

```python
operator_input: str
```

- *Type:* str

---

##### `prediction_input`<sup>Optional</sup> <a name="prediction_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.predictionInput"></a>

```python
prediction_input: NrqlAlertConditionCriticalPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a>

---

##### `threshold_duration_input`<sup>Optional</sup> <a name="threshold_duration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdDurationInput"></a>

```python
threshold_duration_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_generation_input`<sup>Optional</sup> <a name="threshold_generation_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdGenerationInput"></a>

```python
threshold_generation_input: NrqlAlertConditionCriticalThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a>

---

##### `threshold_input`<sup>Optional</sup> <a name="threshold_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdInput"></a>

```python
threshold_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_occurrences_input`<sup>Optional</sup> <a name="threshold_occurrences_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdOccurrencesInput"></a>

```python
threshold_occurrences_input: str
```

- *Type:* str

---

##### `time_function_input`<sup>Optional</sup> <a name="time_function_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.timeFunctionInput"></a>

```python
time_function_input: str
```

- *Type:* str

---

##### `user_defined_threshold_input`<sup>Optional</sup> <a name="user_defined_threshold_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.userDefinedThresholdInput"></a>

```python
user_defined_threshold_input: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThreshold]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>]

---

##### `disable_event_creation`<sup>Required</sup> <a name="disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableEventCreation"></a>

```python
disable_event_creation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `disable_health_status_reporting`<sup>Required</sup> <a name="disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableHealthStatusReporting"></a>

```python
disable_health_status_reporting: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `duration`<sup>Required</sup> <a name="duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.duration"></a>

```python
duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `operator`<sup>Required</sup> <a name="operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.operator"></a>

```python
operator: str
```

- *Type:* str

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_duration`<sup>Required</sup> <a name="threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdDuration"></a>

```python
threshold_duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_occurrences`<sup>Required</sup> <a name="threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdOccurrences"></a>

```python
threshold_occurrences: str
```

- *Type:* str

---

##### `time_function`<sup>Required</sup> <a name="time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.timeFunction"></a>

```python
time_function: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionCritical
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a>

---


### NrqlAlertConditionCriticalPredictionOutputReference <a name="NrqlAlertConditionCriticalPredictionOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resetPredictBy">reset_predict_by</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resetPreferPredictionViolation">reset_prefer_prediction_violation</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_predict_by` <a name="reset_predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resetPredictBy"></a>

```python
def reset_predict_by() -> None
```

##### `reset_prefer_prediction_violation` <a name="reset_prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resetPreferPredictionViolation"></a>

```python
def reset_prefer_prediction_violation() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.predictByInput">predict_by_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.preferPredictionViolationInput">prefer_prediction_violation_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.predictBy">predict_by</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.preferPredictionViolation">prefer_prediction_violation</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `predict_by_input`<sup>Optional</sup> <a name="predict_by_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.predictByInput"></a>

```python
predict_by_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `prefer_prediction_violation_input`<sup>Optional</sup> <a name="prefer_prediction_violation_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.preferPredictionViolationInput"></a>

```python
prefer_prediction_violation_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `predict_by`<sup>Required</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.predictBy"></a>

```python
predict_by: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `prefer_prediction_violation`<sup>Required</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.preferPredictionViolation"></a>

```python
prefer_prediction_violation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionCriticalPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a>

---


### NrqlAlertConditionCriticalThresholdGenerationOutputReference <a name="NrqlAlertConditionCriticalThresholdGenerationOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMaxValue">reset_max_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMinValue">reset_min_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMultiplier">reset_multiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetThresholdScope">reset_threshold_scope</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_max_value` <a name="reset_max_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMaxValue"></a>

```python
def reset_max_value() -> None
```

##### `reset_min_value` <a name="reset_min_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMinValue"></a>

```python
def reset_min_value() -> None
```

##### `reset_multiplier` <a name="reset_multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMultiplier"></a>

```python
def reset_multiplier() -> None
```

##### `reset_threshold_scope` <a name="reset_threshold_scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetThresholdScope"></a>

```python
def reset_threshold_scope() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.maxValueInput">max_value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.minValueInput">min_value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.multiplierInput">multiplier_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.thresholdScopeInput">threshold_scope_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.maxValue">max_value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.minValue">min_value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.multiplier">multiplier</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.thresholdScope">threshold_scope</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `max_value_input`<sup>Optional</sup> <a name="max_value_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.maxValueInput"></a>

```python
max_value_input: str
```

- *Type:* str

---

##### `min_value_input`<sup>Optional</sup> <a name="min_value_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.minValueInput"></a>

```python
min_value_input: str
```

- *Type:* str

---

##### `multiplier_input`<sup>Optional</sup> <a name="multiplier_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.multiplierInput"></a>

```python
multiplier_input: str
```

- *Type:* str

---

##### `threshold_scope_input`<sup>Optional</sup> <a name="threshold_scope_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.thresholdScopeInput"></a>

```python
threshold_scope_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `max_value`<sup>Required</sup> <a name="max_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.maxValue"></a>

```python
max_value: str
```

- *Type:* str

---

##### `min_value`<sup>Required</sup> <a name="min_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.minValue"></a>

```python
min_value: str
```

- *Type:* str

---

##### `multiplier`<sup>Required</sup> <a name="multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.multiplier"></a>

```python
multiplier: str
```

- *Type:* str

---

##### `threshold_scope`<sup>Required</sup> <a name="threshold_scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.thresholdScope"></a>

```python
threshold_scope: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionCriticalThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a>

---


### NrqlAlertConditionCriticalUserDefinedThresholdFacetList <a name="NrqlAlertConditionCriticalUserDefinedThresholdFacetList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThresholdFacet]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a>]

---


### NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference <a name="NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_value` <a name="reset_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | NrqlAlertConditionCriticalUserDefinedThresholdFacet
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a>

---


### NrqlAlertConditionCriticalUserDefinedThresholdList <a name="NrqlAlertConditionCriticalUserDefinedThresholdList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> NrqlAlertConditionCriticalUserDefinedThresholdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThreshold]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>]

---


### NrqlAlertConditionCriticalUserDefinedThresholdOutputReference <a name="NrqlAlertConditionCriticalUserDefinedThresholdOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.putFacet">put_facet</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_facet` <a name="put_facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.putFacet"></a>

```python
def put_facet(
  value: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThresholdFacet]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.putFacet.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a>]

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.facet">facet</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList">NrqlAlertConditionCriticalUserDefinedThresholdFacetList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.facetInput">facet_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.thresholdInput">threshold_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `facet`<sup>Required</sup> <a name="facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.facet"></a>

```python
facet: NrqlAlertConditionCriticalUserDefinedThresholdFacetList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList">NrqlAlertConditionCriticalUserDefinedThresholdFacetList</a>

---

##### `facet_input`<sup>Optional</sup> <a name="facet_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.facetInput"></a>

```python
facet_input: IResolvable | typing.List[NrqlAlertConditionCriticalUserDefinedThresholdFacet]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet">NrqlAlertConditionCriticalUserDefinedThresholdFacet</a>]

---

##### `threshold_input`<sup>Optional</sup> <a name="threshold_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.thresholdInput"></a>

```python
threshold_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | NrqlAlertConditionCriticalUserDefinedThreshold
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold">NrqlAlertConditionCriticalUserDefinedThreshold</a>

---


### NrqlAlertConditionNrqlOutputReference <a name="NrqlAlertConditionNrqlOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetDataAccountId">reset_data_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetEvaluationOffset">reset_evaluation_offset</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetSinceValue">reset_since_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_data_account_id` <a name="reset_data_account_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetDataAccountId"></a>

```python
def reset_data_account_id() -> None
```

##### `reset_evaluation_offset` <a name="reset_evaluation_offset" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetEvaluationOffset"></a>

```python
def reset_evaluation_offset() -> None
```

##### `reset_since_value` <a name="reset_since_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetSinceValue"></a>

```python
def reset_since_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.dataAccountIdInput">data_account_id_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.evaluationOffsetInput">evaluation_offset_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.queryInput">query_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.sinceValueInput">since_value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.dataAccountId">data_account_id</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.evaluationOffset">evaluation_offset</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.query">query</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.sinceValue">since_value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `data_account_id_input`<sup>Optional</sup> <a name="data_account_id_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.dataAccountIdInput"></a>

```python
data_account_id_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `evaluation_offset_input`<sup>Optional</sup> <a name="evaluation_offset_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.evaluationOffsetInput"></a>

```python
evaluation_offset_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `query_input`<sup>Optional</sup> <a name="query_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.queryInput"></a>

```python
query_input: str
```

- *Type:* str

---

##### `since_value_input`<sup>Optional</sup> <a name="since_value_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.sinceValueInput"></a>

```python
since_value_input: str
```

- *Type:* str

---

##### `data_account_id`<sup>Required</sup> <a name="data_account_id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.dataAccountId"></a>

```python
data_account_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `evaluation_offset`<sup>Required</sup> <a name="evaluation_offset" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.evaluationOffset"></a>

```python
evaluation_offset: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.query"></a>

```python
query: str
```

- *Type:* str

---

##### `since_value`<sup>Required</sup> <a name="since_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.sinceValue"></a>

```python
since_value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionNrql
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a>

---


### NrqlAlertConditionOutlierConfigurationDbscanOutputReference <a name="NrqlAlertConditionOutlierConfigurationDbscanOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resetEvaluationGroupFacet">reset_evaluation_group_facet</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_evaluation_group_facet` <a name="reset_evaluation_group_facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resetEvaluationGroupFacet"></a>

```python
def reset_evaluation_group_facet() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.epsilonInput">epsilon_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.evaluationGroupFacetInput">evaluation_group_facet_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.minimumPointsInput">minimum_points_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.epsilon">epsilon</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.evaluationGroupFacet">evaluation_group_facet</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.minimumPoints">minimum_points</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `epsilon_input`<sup>Optional</sup> <a name="epsilon_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.epsilonInput"></a>

```python
epsilon_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `evaluation_group_facet_input`<sup>Optional</sup> <a name="evaluation_group_facet_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.evaluationGroupFacetInput"></a>

```python
evaluation_group_facet_input: str
```

- *Type:* str

---

##### `minimum_points_input`<sup>Optional</sup> <a name="minimum_points_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.minimumPointsInput"></a>

```python
minimum_points_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `epsilon`<sup>Required</sup> <a name="epsilon" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.epsilon"></a>

```python
epsilon: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `evaluation_group_facet`<sup>Required</sup> <a name="evaluation_group_facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.evaluationGroupFacet"></a>

```python
evaluation_group_facet: str
```

- *Type:* str

---

##### `minimum_points`<sup>Required</sup> <a name="minimum_points" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.minimumPoints"></a>

```python
minimum_points: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionOutlierConfigurationDbscan
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a>

---


### NrqlAlertConditionOutlierConfigurationOutputReference <a name="NrqlAlertConditionOutlierConfigurationOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.putDbscan">put_dbscan</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_dbscan` <a name="put_dbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.putDbscan"></a>

```python
def put_dbscan(
  epsilon: typing.Union[int, float],
  minimum_points: typing.Union[int, float],
  evaluation_group_facet: str = None
) -> None
```

###### `epsilon`<sup>Required</sup> <a name="epsilon" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.putDbscan.parameter.epsilon"></a>

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `epsilon` field is in limited release and only enabled for preview on a per-account basis.

* Radius (distance threshold) for DBSCAN in the units of the query result. Smaller values tighten clusters; larger values broaden them. Must be > 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#epsilon | NrqlAlertCondition#epsilon}

---

###### `minimum_points`<sup>Required</sup> <a name="minimum_points" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.putDbscan.parameter.minimumPoints"></a>

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `minimum_points` field is in limited release and only enabled for preview on a per-account basis.

* Minimum number of neighboring points needed to form a cluster. Must be >= 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#minimum_points | NrqlAlertCondition#minimum_points}

---

###### `evaluation_group_facet`<sup>Optional</sup> <a name="evaluation_group_facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.putDbscan.parameter.evaluationGroupFacet"></a>

- *Type:* str

BETA PREVIEW: the `evaluation_group_facet` field is in limited release and only enabled for preview on a per-account basis.

* Optional NRQL facet attribute used to segment data into groups (e.g. `host`, `region`) before running outlier detection. Omit to evaluate all results together.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_group_facet | NrqlAlertCondition#evaluation_group_facet}

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.dbscan">dbscan</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference">NrqlAlertConditionOutlierConfigurationDbscanOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.dbscanInput">dbscan_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `dbscan`<sup>Required</sup> <a name="dbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.dbscan"></a>

```python
dbscan: NrqlAlertConditionOutlierConfigurationDbscanOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference">NrqlAlertConditionOutlierConfigurationDbscanOutputReference</a>

---

##### `dbscan_input`<sup>Optional</sup> <a name="dbscan_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.dbscanInput"></a>

```python
dbscan_input: NrqlAlertConditionOutlierConfigurationDbscan
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionOutlierConfiguration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a>

---


### NrqlAlertConditionTemplateOutputReference <a name="NrqlAlertConditionTemplateOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.versionInput">version_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.version">version</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `version_input`<sup>Optional</sup> <a name="version_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.versionInput"></a>

```python
version_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.version"></a>

```python
version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionTemplate
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a>

---


### NrqlAlertConditionTermList <a name="NrqlAlertConditionTermList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTermList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> NrqlAlertConditionTermOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[NrqlAlertConditionTerm]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>]

---


### NrqlAlertConditionTermOutputReference <a name="NrqlAlertConditionTermOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTermOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.putPrediction">put_prediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDisableEventCreation">reset_disable_event_creation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDisableHealthStatusReporting">reset_disable_health_status_reporting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDuration">reset_duration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetOperator">reset_operator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetPrediction">reset_prediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetPriority">reset_priority</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetThresholdDuration">reset_threshold_duration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetThresholdOccurrences">reset_threshold_occurrences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetTimeFunction">reset_time_function</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_prediction` <a name="put_prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.putPrediction"></a>

```python
def put_prediction(
  predict_by: typing.Union[int, float] = None,
  prefer_prediction_violation: bool | IResolvable = None
) -> None
```

###### `predict_by`<sup>Optional</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.putPrediction.parameter.predictBy"></a>

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

###### `prefer_prediction_violation`<sup>Optional</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.putPrediction.parameter.preferPredictionViolation"></a>

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

##### `reset_disable_event_creation` <a name="reset_disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDisableEventCreation"></a>

```python
def reset_disable_event_creation() -> None
```

##### `reset_disable_health_status_reporting` <a name="reset_disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDisableHealthStatusReporting"></a>

```python
def reset_disable_health_status_reporting() -> None
```

##### `reset_duration` <a name="reset_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDuration"></a>

```python
def reset_duration() -> None
```

##### `reset_operator` <a name="reset_operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetOperator"></a>

```python
def reset_operator() -> None
```

##### `reset_prediction` <a name="reset_prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetPrediction"></a>

```python
def reset_prediction() -> None
```

##### `reset_priority` <a name="reset_priority" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetPriority"></a>

```python
def reset_priority() -> None
```

##### `reset_threshold_duration` <a name="reset_threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetThresholdDuration"></a>

```python
def reset_threshold_duration() -> None
```

##### `reset_threshold_occurrences` <a name="reset_threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetThresholdOccurrences"></a>

```python
def reset_threshold_occurrences() -> None
```

##### `reset_time_function` <a name="reset_time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetTimeFunction"></a>

```python
def reset_time_function() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.prediction">prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference">NrqlAlertConditionTermPredictionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableEventCreationInput">disable_event_creation_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableHealthStatusReportingInput">disable_health_status_reporting_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.durationInput">duration_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.operatorInput">operator_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.predictionInput">prediction_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.priorityInput">priority_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdDurationInput">threshold_duration_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdInput">threshold_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdOccurrencesInput">threshold_occurrences_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.timeFunctionInput">time_function_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableEventCreation">disable_event_creation</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableHealthStatusReporting">disable_health_status_reporting</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.duration">duration</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.operator">operator</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.priority">priority</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdDuration">threshold_duration</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdOccurrences">threshold_occurrences</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.timeFunction">time_function</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `prediction`<sup>Required</sup> <a name="prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.prediction"></a>

```python
prediction: NrqlAlertConditionTermPredictionOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference">NrqlAlertConditionTermPredictionOutputReference</a>

---

##### `disable_event_creation_input`<sup>Optional</sup> <a name="disable_event_creation_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableEventCreationInput"></a>

```python
disable_event_creation_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `disable_health_status_reporting_input`<sup>Optional</sup> <a name="disable_health_status_reporting_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableHealthStatusReportingInput"></a>

```python
disable_health_status_reporting_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `duration_input`<sup>Optional</sup> <a name="duration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.durationInput"></a>

```python
duration_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `operator_input`<sup>Optional</sup> <a name="operator_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.operatorInput"></a>

```python
operator_input: str
```

- *Type:* str

---

##### `prediction_input`<sup>Optional</sup> <a name="prediction_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.predictionInput"></a>

```python
prediction_input: NrqlAlertConditionTermPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a>

---

##### `priority_input`<sup>Optional</sup> <a name="priority_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.priorityInput"></a>

```python
priority_input: str
```

- *Type:* str

---

##### `threshold_duration_input`<sup>Optional</sup> <a name="threshold_duration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdDurationInput"></a>

```python
threshold_duration_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_input`<sup>Optional</sup> <a name="threshold_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdInput"></a>

```python
threshold_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_occurrences_input`<sup>Optional</sup> <a name="threshold_occurrences_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdOccurrencesInput"></a>

```python
threshold_occurrences_input: str
```

- *Type:* str

---

##### `time_function_input`<sup>Optional</sup> <a name="time_function_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.timeFunctionInput"></a>

```python
time_function_input: str
```

- *Type:* str

---

##### `disable_event_creation`<sup>Required</sup> <a name="disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableEventCreation"></a>

```python
disable_event_creation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `disable_health_status_reporting`<sup>Required</sup> <a name="disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableHealthStatusReporting"></a>

```python
disable_health_status_reporting: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `duration`<sup>Required</sup> <a name="duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.duration"></a>

```python
duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `operator`<sup>Required</sup> <a name="operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.operator"></a>

```python
operator: str
```

- *Type:* str

---

##### `priority`<sup>Required</sup> <a name="priority" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.priority"></a>

```python
priority: str
```

- *Type:* str

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_duration`<sup>Required</sup> <a name="threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdDuration"></a>

```python
threshold_duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_occurrences`<sup>Required</sup> <a name="threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdOccurrences"></a>

```python
threshold_occurrences: str
```

- *Type:* str

---

##### `time_function`<sup>Required</sup> <a name="time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.timeFunction"></a>

```python
time_function: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | NrqlAlertConditionTerm
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm">NrqlAlertConditionTerm</a>

---


### NrqlAlertConditionTermPredictionOutputReference <a name="NrqlAlertConditionTermPredictionOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resetPredictBy">reset_predict_by</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resetPreferPredictionViolation">reset_prefer_prediction_violation</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_predict_by` <a name="reset_predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resetPredictBy"></a>

```python
def reset_predict_by() -> None
```

##### `reset_prefer_prediction_violation` <a name="reset_prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resetPreferPredictionViolation"></a>

```python
def reset_prefer_prediction_violation() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.predictByInput">predict_by_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.preferPredictionViolationInput">prefer_prediction_violation_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.predictBy">predict_by</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.preferPredictionViolation">prefer_prediction_violation</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `predict_by_input`<sup>Optional</sup> <a name="predict_by_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.predictByInput"></a>

```python
predict_by_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `prefer_prediction_violation_input`<sup>Optional</sup> <a name="prefer_prediction_violation_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.preferPredictionViolationInput"></a>

```python
prefer_prediction_violation_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `predict_by`<sup>Required</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.predictBy"></a>

```python
predict_by: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `prefer_prediction_violation`<sup>Required</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.preferPredictionViolation"></a>

```python
prefer_prediction_violation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionTermPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a>

---


### NrqlAlertConditionTimeoutsOutputReference <a name="NrqlAlertConditionTimeoutsOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resetCreate">reset_create</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_create` <a name="reset_create" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resetCreate"></a>

```python
def reset_create() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.createInput">create_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.create">create</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `create_input`<sup>Optional</sup> <a name="create_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.createInput"></a>

```python
create_input: str
```

- *Type:* str

---

##### `create`<sup>Required</sup> <a name="create" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.create"></a>

```python
create: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | NrqlAlertConditionTimeouts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a>

---


### NrqlAlertConditionWarningOutputReference <a name="NrqlAlertConditionWarningOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putPrediction">put_prediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration">put_threshold_generation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putUserDefinedThreshold">put_user_defined_threshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDisableEventCreation">reset_disable_event_creation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDisableHealthStatusReporting">reset_disable_health_status_reporting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDuration">reset_duration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetOperator">reset_operator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetPrediction">reset_prediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThreshold">reset_threshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdDuration">reset_threshold_duration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdGeneration">reset_threshold_generation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdOccurrences">reset_threshold_occurrences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetTimeFunction">reset_time_function</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetUserDefinedThreshold">reset_user_defined_threshold</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_prediction` <a name="put_prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putPrediction"></a>

```python
def put_prediction(
  predict_by: typing.Union[int, float] = None,
  prefer_prediction_violation: bool | IResolvable = None
) -> None
```

###### `predict_by`<sup>Optional</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putPrediction.parameter.predictBy"></a>

- *Type:* typing.Union[int, float]

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

###### `prefer_prediction_violation`<sup>Optional</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putPrediction.parameter.preferPredictionViolation"></a>

- *Type:* bool | cdktn.IResolvable

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

##### `put_threshold_generation` <a name="put_threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration"></a>

```python
def put_threshold_generation(
  max_value: str = None,
  min_value: str = None,
  multiplier: str = None,
  threshold_scope: typing.List[str] = None
) -> None
```

###### `max_value`<sup>Optional</sup> <a name="max_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration.parameter.maxValue"></a>

- *Type:* str

The highest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#max_value | NrqlAlertCondition#max_value}

---

###### `min_value`<sup>Optional</sup> <a name="min_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration.parameter.minValue"></a>

- *Type:* str

The lowest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#min_value | NrqlAlertCondition#min_value}

---

###### `multiplier`<sup>Optional</sup> <a name="multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration.parameter.multiplier"></a>

- *Type:* str

Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#multiplier | NrqlAlertCondition#multiplier}

---

###### `threshold_scope`<sup>Optional</sup> <a name="threshold_scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration.parameter.thresholdScope"></a>

- *Type:* typing.List[str]

Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_scope | NrqlAlertCondition#threshold_scope}

---

##### `put_user_defined_threshold` <a name="put_user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putUserDefinedThreshold"></a>

```python
def put_user_defined_threshold(
  value: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThreshold]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putUserDefinedThreshold.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>]

---

##### `reset_disable_event_creation` <a name="reset_disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDisableEventCreation"></a>

```python
def reset_disable_event_creation() -> None
```

##### `reset_disable_health_status_reporting` <a name="reset_disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDisableHealthStatusReporting"></a>

```python
def reset_disable_health_status_reporting() -> None
```

##### `reset_duration` <a name="reset_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDuration"></a>

```python
def reset_duration() -> None
```

##### `reset_operator` <a name="reset_operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetOperator"></a>

```python
def reset_operator() -> None
```

##### `reset_prediction` <a name="reset_prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetPrediction"></a>

```python
def reset_prediction() -> None
```

##### `reset_threshold` <a name="reset_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThreshold"></a>

```python
def reset_threshold() -> None
```

##### `reset_threshold_duration` <a name="reset_threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdDuration"></a>

```python
def reset_threshold_duration() -> None
```

##### `reset_threshold_generation` <a name="reset_threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdGeneration"></a>

```python
def reset_threshold_generation() -> None
```

##### `reset_threshold_occurrences` <a name="reset_threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdOccurrences"></a>

```python
def reset_threshold_occurrences() -> None
```

##### `reset_time_function` <a name="reset_time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetTimeFunction"></a>

```python
def reset_time_function() -> None
```

##### `reset_user_defined_threshold` <a name="reset_user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetUserDefinedThreshold"></a>

```python
def reset_user_defined_threshold() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.prediction">prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference">NrqlAlertConditionWarningPredictionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdGeneration">threshold_generation</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference">NrqlAlertConditionWarningThresholdGenerationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.userDefinedThreshold">user_defined_threshold</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList">NrqlAlertConditionWarningUserDefinedThresholdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableEventCreationInput">disable_event_creation_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableHealthStatusReportingInput">disable_health_status_reporting_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.durationInput">duration_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.operatorInput">operator_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.predictionInput">prediction_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdDurationInput">threshold_duration_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdGenerationInput">threshold_generation_input</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdInput">threshold_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdOccurrencesInput">threshold_occurrences_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.timeFunctionInput">time_function_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.userDefinedThresholdInput">user_defined_threshold_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableEventCreation">disable_event_creation</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableHealthStatusReporting">disable_health_status_reporting</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.duration">duration</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.operator">operator</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdDuration">threshold_duration</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdOccurrences">threshold_occurrences</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.timeFunction">time_function</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `prediction`<sup>Required</sup> <a name="prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.prediction"></a>

```python
prediction: NrqlAlertConditionWarningPredictionOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference">NrqlAlertConditionWarningPredictionOutputReference</a>

---

##### `threshold_generation`<sup>Required</sup> <a name="threshold_generation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdGeneration"></a>

```python
threshold_generation: NrqlAlertConditionWarningThresholdGenerationOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference">NrqlAlertConditionWarningThresholdGenerationOutputReference</a>

---

##### `user_defined_threshold`<sup>Required</sup> <a name="user_defined_threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.userDefinedThreshold"></a>

```python
user_defined_threshold: NrqlAlertConditionWarningUserDefinedThresholdList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList">NrqlAlertConditionWarningUserDefinedThresholdList</a>

---

##### `disable_event_creation_input`<sup>Optional</sup> <a name="disable_event_creation_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableEventCreationInput"></a>

```python
disable_event_creation_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `disable_health_status_reporting_input`<sup>Optional</sup> <a name="disable_health_status_reporting_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableHealthStatusReportingInput"></a>

```python
disable_health_status_reporting_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `duration_input`<sup>Optional</sup> <a name="duration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.durationInput"></a>

```python
duration_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `operator_input`<sup>Optional</sup> <a name="operator_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.operatorInput"></a>

```python
operator_input: str
```

- *Type:* str

---

##### `prediction_input`<sup>Optional</sup> <a name="prediction_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.predictionInput"></a>

```python
prediction_input: NrqlAlertConditionWarningPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a>

---

##### `threshold_duration_input`<sup>Optional</sup> <a name="threshold_duration_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdDurationInput"></a>

```python
threshold_duration_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_generation_input`<sup>Optional</sup> <a name="threshold_generation_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdGenerationInput"></a>

```python
threshold_generation_input: NrqlAlertConditionWarningThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a>

---

##### `threshold_input`<sup>Optional</sup> <a name="threshold_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdInput"></a>

```python
threshold_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_occurrences_input`<sup>Optional</sup> <a name="threshold_occurrences_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdOccurrencesInput"></a>

```python
threshold_occurrences_input: str
```

- *Type:* str

---

##### `time_function_input`<sup>Optional</sup> <a name="time_function_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.timeFunctionInput"></a>

```python
time_function_input: str
```

- *Type:* str

---

##### `user_defined_threshold_input`<sup>Optional</sup> <a name="user_defined_threshold_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.userDefinedThresholdInput"></a>

```python
user_defined_threshold_input: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThreshold]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>]

---

##### `disable_event_creation`<sup>Required</sup> <a name="disable_event_creation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableEventCreation"></a>

```python
disable_event_creation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `disable_health_status_reporting`<sup>Required</sup> <a name="disable_health_status_reporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableHealthStatusReporting"></a>

```python
disable_health_status_reporting: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `duration`<sup>Required</sup> <a name="duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.duration"></a>

```python
duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `operator`<sup>Required</sup> <a name="operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.operator"></a>

```python
operator: str
```

- *Type:* str

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_duration`<sup>Required</sup> <a name="threshold_duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdDuration"></a>

```python
threshold_duration: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_occurrences`<sup>Required</sup> <a name="threshold_occurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdOccurrences"></a>

```python
threshold_occurrences: str
```

- *Type:* str

---

##### `time_function`<sup>Required</sup> <a name="time_function" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.timeFunction"></a>

```python
time_function: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionWarning
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a>

---


### NrqlAlertConditionWarningPredictionOutputReference <a name="NrqlAlertConditionWarningPredictionOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resetPredictBy">reset_predict_by</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resetPreferPredictionViolation">reset_prefer_prediction_violation</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_predict_by` <a name="reset_predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resetPredictBy"></a>

```python
def reset_predict_by() -> None
```

##### `reset_prefer_prediction_violation` <a name="reset_prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resetPreferPredictionViolation"></a>

```python
def reset_prefer_prediction_violation() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.predictByInput">predict_by_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.preferPredictionViolationInput">prefer_prediction_violation_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.predictBy">predict_by</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.preferPredictionViolation">prefer_prediction_violation</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `predict_by_input`<sup>Optional</sup> <a name="predict_by_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.predictByInput"></a>

```python
predict_by_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `prefer_prediction_violation_input`<sup>Optional</sup> <a name="prefer_prediction_violation_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.preferPredictionViolationInput"></a>

```python
prefer_prediction_violation_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `predict_by`<sup>Required</sup> <a name="predict_by" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.predictBy"></a>

```python
predict_by: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `prefer_prediction_violation`<sup>Required</sup> <a name="prefer_prediction_violation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.preferPredictionViolation"></a>

```python
prefer_prediction_violation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionWarningPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a>

---


### NrqlAlertConditionWarningThresholdGenerationOutputReference <a name="NrqlAlertConditionWarningThresholdGenerationOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMaxValue">reset_max_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMinValue">reset_min_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMultiplier">reset_multiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetThresholdScope">reset_threshold_scope</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_max_value` <a name="reset_max_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMaxValue"></a>

```python
def reset_max_value() -> None
```

##### `reset_min_value` <a name="reset_min_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMinValue"></a>

```python
def reset_min_value() -> None
```

##### `reset_multiplier` <a name="reset_multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMultiplier"></a>

```python
def reset_multiplier() -> None
```

##### `reset_threshold_scope` <a name="reset_threshold_scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetThresholdScope"></a>

```python
def reset_threshold_scope() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.maxValueInput">max_value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.minValueInput">min_value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.multiplierInput">multiplier_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.thresholdScopeInput">threshold_scope_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.maxValue">max_value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.minValue">min_value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.multiplier">multiplier</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.thresholdScope">threshold_scope</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `max_value_input`<sup>Optional</sup> <a name="max_value_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.maxValueInput"></a>

```python
max_value_input: str
```

- *Type:* str

---

##### `min_value_input`<sup>Optional</sup> <a name="min_value_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.minValueInput"></a>

```python
min_value_input: str
```

- *Type:* str

---

##### `multiplier_input`<sup>Optional</sup> <a name="multiplier_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.multiplierInput"></a>

```python
multiplier_input: str
```

- *Type:* str

---

##### `threshold_scope_input`<sup>Optional</sup> <a name="threshold_scope_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.thresholdScopeInput"></a>

```python
threshold_scope_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `max_value`<sup>Required</sup> <a name="max_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.maxValue"></a>

```python
max_value: str
```

- *Type:* str

---

##### `min_value`<sup>Required</sup> <a name="min_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.minValue"></a>

```python
min_value: str
```

- *Type:* str

---

##### `multiplier`<sup>Required</sup> <a name="multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.multiplier"></a>

```python
multiplier: str
```

- *Type:* str

---

##### `threshold_scope`<sup>Required</sup> <a name="threshold_scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.thresholdScope"></a>

```python
threshold_scope: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.internalValue"></a>

```python
internal_value: NrqlAlertConditionWarningThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a>

---


### NrqlAlertConditionWarningUserDefinedThresholdFacetList <a name="NrqlAlertConditionWarningUserDefinedThresholdFacetList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThresholdFacet]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a>]

---


### NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference <a name="NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_value` <a name="reset_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | NrqlAlertConditionWarningUserDefinedThresholdFacet
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a>

---


### NrqlAlertConditionWarningUserDefinedThresholdList <a name="NrqlAlertConditionWarningUserDefinedThresholdList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> NrqlAlertConditionWarningUserDefinedThresholdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThreshold]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>]

---


### NrqlAlertConditionWarningUserDefinedThresholdOutputReference <a name="NrqlAlertConditionWarningUserDefinedThresholdOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer"></a>

```python
from cdktn_provider_newrelic import nrql_alert_condition

nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.putFacet">put_facet</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_facet` <a name="put_facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.putFacet"></a>

```python
def put_facet(
  value: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThresholdFacet]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.putFacet.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a>]

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.facet">facet</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList">NrqlAlertConditionWarningUserDefinedThresholdFacetList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.facetInput">facet_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.thresholdInput">threshold_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `facet`<sup>Required</sup> <a name="facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.facet"></a>

```python
facet: NrqlAlertConditionWarningUserDefinedThresholdFacetList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList">NrqlAlertConditionWarningUserDefinedThresholdFacetList</a>

---

##### `facet_input`<sup>Optional</sup> <a name="facet_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.facetInput"></a>

```python
facet_input: IResolvable | typing.List[NrqlAlertConditionWarningUserDefinedThresholdFacet]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet">NrqlAlertConditionWarningUserDefinedThresholdFacet</a>]

---

##### `threshold_input`<sup>Optional</sup> <a name="threshold_input" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.thresholdInput"></a>

```python
threshold_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | NrqlAlertConditionWarningUserDefinedThreshold
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold">NrqlAlertConditionWarningUserDefinedThreshold</a>

---



