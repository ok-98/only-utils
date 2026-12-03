[**only-utils**](README.md)

***

# only-utils

## Namespaces

- [default](only-utils/namespaces/default.md)

## Type Aliases

### Entries

> **Entries**\<`T`\> = `{ [K in StringKeys<T>]-?: [K, T[K]] }`\[[`StringKeys`](#stringkeys)\<`T`\>\]

Defined in: [object-utils.ts:131](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L131)

The `[key, value]` pairs of `T`, as returned by `Object.entries`.

#### Type Parameters

##### T

`T`

***

### FromEntries

> **FromEntries**\<`E`\> = `{ [P in E[number] as P[0]]: P[1] }`

Defined in: [object-utils.ts:138](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L138)

The object built from `[key, value]` pairs, as returned by `Object.fromEntries`.

#### Type Parameters

##### E

`E` *extends* readonly (readonly \[`PropertyKey`, `unknown`\])[]

***

### MobileDevice

> **MobileDevice** = `"Android"` \| `"BlackBerry"` \| `"iPhone"` \| `"iPad"` \| `"iPod"` \| `"Opera Mini"` \| `"IEMobile"` \| `"WPDesktop"`

Defined in: [browser/device-utils.ts:7](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L7)

Represents a mobile device.

***

### RetryOptions

> **RetryOptions** = `object`

Defined in: [async-utils.ts:52](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L52)

Options for [retry](#retry).

#### Properties

##### attempts

> **attempts**: `number`

Defined in: [async-utils.ts:54](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L54)

The maximum number of attempts (always at least one).

##### delay?

> `optional` **delay?**: `number` \| ((`attempt`, `error`) => `number`)

Defined in: [async-utils.ts:60](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L60)

Milliseconds to wait before the next attempt: a fixed number, or a function of
the attempt that just failed (1-based) and its error, e.g. `(n) => 100 * 2 ** n` for exponential backoff.
Defaults to no delay.

##### shouldRetry?

> `optional` **shouldRetry?**: (`error`, `attempt`) => `boolean`

Defined in: [async-utils.ts:65](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L65)

Decides whether an error is worth retrying. When it returns `false`, `retry`
rejects with that error as is. Defaults to retrying every error.

###### Parameters

###### error

`unknown`

###### attempt

`number`

###### Returns

`boolean`

***

### StringKeys

> **StringKeys**\<`T`\> = `Extract`\<keyof `T`, `string`\>

Defined in: [object-utils.ts:126](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L126)

The string keys of `T`, as returned by `Object.keys`.

#### Type Parameters

##### T

`T`

## Variables

### EMPTY\_ARRAY

> `const` **EMPTY\_ARRAY**: readonly \[\]

Defined in: [const-utils.ts:9](https://github.com/ok-98/only-utils/blob/main/lib/utils/const-utils.ts#L9)

An empty array.

***

### EMPTY\_OBJECT

> `const` **EMPTY\_OBJECT**: `object`

Defined in: [const-utils.ts:4](https://github.com/ok-98/only-utils/blob/main/lib/utils/const-utils.ts#L4)

Represents an empty object.

## Functions

### alwaysFalse()

> **alwaysFalse**(...`_`): `boolean`

Defined in: [bool-utils.ts:13](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L13)

A utility function that always returns false.

#### Parameters

##### \_

...`unknown`[]

any parameter (ignored)

#### Returns

`boolean`

Always false.

***

### alwaysTrue()

> **alwaysTrue**(...`_`): `boolean`

Defined in: [bool-utils.ts:6](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L6)

Returns true always.

#### Parameters

##### \_

...`unknown`[]

any parameter (ignored)

#### Returns

`boolean`

Always true

***

### areDefined()

> **areDefined**\<`T`\>(`values`): `values is T[]`

Defined in: [nullish-utils.ts:24](https://github.com/ok-98/only-utils/blob/main/lib/utils/nullish-utils.ts#L24)

Checks if all values in an array are defined.

#### Type Parameters

##### T

`T`

#### Parameters

##### values

`Optional`\<`T`\>[]

The array of values to check.

#### Returns

`values is T[]`

`true` if all values are defined, `false` otherwise.

***

### areEqual()

> **areEqual**\<`T`\>(...`values`): `boolean`

Defined in: [object-utils.ts:41](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L41)

Checks if multiple values are equal.

#### Type Parameters

##### T

`T`

The type of the values.

#### Parameters

##### values

...\[`T`, `T`, `...T[]`\]

The values to compare.

#### Returns

`boolean`

- True if all values are equal, false otherwise.

***

### areNotDefined()

> **areNotDefined**\<`T`\>(`values`): `values is Nullish[]`

Defined in: [nullish-utils.ts:43](https://github.com/ok-98/only-utils/blob/main/lib/utils/nullish-utils.ts#L43)

Checks if all values in an array are not defined.

#### Type Parameters

##### T

`T`

#### Parameters

##### values

`Optional`\<`T`\>[]

The array of values to check.

#### Returns

`values is Nullish[]`

True if all values are not defined, false otherwise.

***

### asArray()

> **asArray**\<`Value`, `Key`\>(`value`): `Value`[]

Defined in: [collection-utils/list-utils.ts:79](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L79)

Converts a collection-like value into an array.

#### Type Parameters

##### Value

`Value`

The type of values in the collection.

##### Key

`Key` = `unknown`

The type of keys in the collection.

#### Parameters

##### value

`Optional`\<`CollectionLike`\<`Value`, `Key`\>\>

The collection-like value to convert.

#### Returns

`Value`[]

- The converted array.

***

### asType()

> **asType**\<`T`\>(`value`): `T`

Defined in: [object-utils.ts:96](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L96)

Casts a value to the specified type.

#### Type Parameters

##### T

`T`

The type to cast the value to.

#### Parameters

##### value

`unknown`

The value to be casted.

#### Returns

`T`

The casted value.

***

### asValueOrNull()

> **asValueOrNull**\<`T`\>(`value`): `TOrNull`\<`T`\>

Defined in: [nullish-utils.ts:63](https://github.com/ok-98/only-utils/blob/main/lib/utils/nullish-utils.ts#L63)

Returns the value if it is defined, otherwise returns null.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`Optional`\<`T`\>

The value to check.

#### Returns

`TOrNull`\<`T`\>

The value if it is defined, otherwise null.

***

### asValueOrUndefined()

> **asValueOrUndefined**\<`T`\>(`value`): `TOrUndefined`\<`T`\>

Defined in: [nullish-utils.ts:55](https://github.com/ok-98/only-utils/blob/main/lib/utils/nullish-utils.ts#L55)

Converts an optional value to its corresponding value or undefined.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`Optional`\<`T`\>

The optional value to convert.

#### Returns

`TOrUndefined`\<`T`\>

The corresponding value if it is defined, otherwise undefined.

***

### asyncForEach()

#### Call Signature

> **asyncForEach**\<`T`\>(`array`, `callback`, `resolveType?`): `Promise`\<`void`[]\>

Defined in: [collection-utils/list-utils.ts:304](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L304)

Asynchronously iterates over an array, running the callback for every item in parallel.

##### Type Parameters

###### T

`T`

##### Parameters

###### array

`T`[]

The array to iterate over.

###### callback

`Promisify`\<(`item`, `index`, `array`) => `void`\>

The callback function to execute for each item.

###### resolveType?

`"all"`

`'all'` (default) rejects on the first failure; `'allSettled'` waits for every callback and resolves to their settled results.

##### Returns

`Promise`\<`void`[]\>

A promise that resolves to the callbacks' results (`void[]`), or to `PromiseSettledResult<void>[]` with `'allSettled'`.

#### Call Signature

> **asyncForEach**\<`T`\>(`array`, `callback`, `resolveType`): `Promise`\<`PromiseSettledResult`\<`void`\>[]\>

Defined in: [collection-utils/list-utils.ts:309](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L309)

Asynchronously iterates over an array, running the callback for every item in parallel.

##### Type Parameters

###### T

`T`

##### Parameters

###### array

`T`[]

The array to iterate over.

###### callback

`Promisify`\<(`item`, `index`, `array`) => `void`\>

The callback function to execute for each item.

###### resolveType

`"allSettled"`

`'all'` (default) rejects on the first failure; `'allSettled'` waits for every callback and resolves to their settled results.

##### Returns

`Promise`\<`PromiseSettledResult`\<`void`\>[]\>

A promise that resolves to the callbacks' results (`void[]`), or to `PromiseSettledResult<void>[]` with `'allSettled'`.

#### Call Signature

> **asyncForEach**\<`T`\>(`array`, `callback`, `resolveType?`): `Promise`\<`void`[] \| `PromiseSettledResult`\<`void`\>[]\>

Defined in: [collection-utils/list-utils.ts:314](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L314)

Asynchronously iterates over an array, running the callback for every item in parallel.

##### Type Parameters

###### T

`T`

##### Parameters

###### array

`T`[]

The array to iterate over.

###### callback

`Promisify`\<(`item`, `index`, `array`) => `void`\>

The callback function to execute for each item.

###### resolveType?

`ResolveType`

`'all'` (default) rejects on the first failure; `'allSettled'` waits for every callback and resolves to their settled results.

##### Returns

`Promise`\<`void`[] \| `PromiseSettledResult`\<`void`\>[]\>

A promise that resolves to the callbacks' results (`void[]`), or to `PromiseSettledResult<void>[]` with `'allSettled'`.

***

### braceYourself()

> **braceYourself**(`value`, `braces?`): `string`

Defined in: [string-utils.ts:11](https://github.com/ok-98/only-utils/blob/main/lib/utils/string-utils.ts#L11)

Wraps the given value with braces.

#### Parameters

##### value

`string`

The value to be wrapped.

##### braces?

`Braces` = `...`

The `[start, end]` brace characters. Default is `['{', '}']`.

#### Returns

`string`

The wrapped value.

***

### delayedFunction()

> **delayedFunction**\<`R`\>(`ms`, `fn`, ...`funcProps`): `Promise`\<`R`\>

Defined in: [async-utils.ts:40](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L40)

Executes a function after a specified delay.

#### Type Parameters

##### R

`R` = `void`

#### Parameters

##### ms

`number`

The delay in milliseconds.

##### fn

`AsyncFunctionOrNot`\<`AnyFunction`\<`R`\>\>

The function to be executed.

##### funcProps

...`any`[]

The parameters to be passed to the function.

#### Returns

`Promise`\<`R`\>

A promise that resolves with the result of the function execution.

***

### EMPTY\_ARROW\_FUNCTION()

> **EMPTY\_ARROW\_FUNCTION**(...`_`): `void`

Defined in: [function-utils.ts:6](https://github.com/ok-98/only-utils/blob/main/lib/utils/function-utils.ts#L6)

An empty arrow function that takes any number of arguments and returns void.

#### Parameters

##### \_

...`unknown`[]

#### Returns

`void`

***

### EMPTY\_ASYNC\_ARROW\_FUNCTION()

> **EMPTY\_ASYNC\_ARROW\_FUNCTION**(...`_`): `Promise`\<`void`\>

Defined in: [function-utils.ts:13](https://github.com/ok-98/only-utils/blob/main/lib/utils/function-utils.ts#L13)

An empty async arrow function that takes any number of arguments.

#### Parameters

##### \_

...`unknown`[]

#### Returns

`Promise`\<`void`\>

A Promise that resolves to void.

***

### emptyListToUndefined()

> **emptyListToUndefined**\<`Value`\>(`value`): `TOrUndefined`\<`CollectionLike`\<`Value`\>\>

Defined in: [collection-utils/list-utils.ts:187](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L187)

Converts an empty list to undefined.

#### Type Parameters

##### Value

`Value`

#### Parameters

##### value

`CollectionLike`\<`Value`\>

The list to convert.

#### Returns

`TOrUndefined`\<`CollectionLike`\<`Value`\>\>

The converted list, or undefined if the list is empty.

***

### emptyStringToUndefined()

> **emptyStringToUndefined**(`value`): `TOrUndefined`\<`string`\>

Defined in: [string-utils.ts:31](https://github.com/ok-98/only-utils/blob/main/lib/utils/string-utils.ts#L31)

Converts an empty string to undefined.

#### Parameters

##### value

`Optional`\<`string`\>

The string value to convert.

#### Returns

`TOrUndefined`\<`string`\>

The converted string value or undefined if the input is an empty string.

***

### executeIfDefined()

> **executeIfDefined**\<`T`\>(`value`, `callback`): `void`

Defined in: [nullish-utils.ts:86](https://github.com/ok-98/only-utils/blob/main/lib/utils/nullish-utils.ts#L86)

Executes the provided callback function if the value is defined.

#### Type Parameters

##### T

`T`

The type of the value.

#### Parameters

##### value

`Optional`\<`T`\>

The value to check for definedness.

##### callback

`SimpleFunction`\<`T`\>

The callback function to execute if the value is defined.

#### Returns

`void`

***

### filterAsync()

> **filterAsync**\<`T`\>(`array`, `predicate`): `Promise`\<`T`[]\>

Defined in: [async-utils.ts:134](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L134)

Filters an array asynchronously based on a predicate function.

#### Type Parameters

##### T

`T`

#### Parameters

##### array

`T`[]

The array to filter.

##### predicate

(`value`) => `PromiseOrAwaited`\<`boolean`\>

The predicate function that determines whether an item should be included in the filtered array.

#### Returns

`Promise`\<`T`[]\>

A promise that resolves to the filtered array.

***

### filterNullishArray()

> **filterNullishArray**\<`Value`\>(`value`): `Value`[]

Defined in: [collection-utils/list-utils.ts:90](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L90)

Filters out nullish values from an array-like object.

#### Type Parameters

##### Value

`Value`

The type of values in the array.

#### Parameters

##### value

`ArrayLike`\<`Optional`\<`Value`\>\>

The array-like object to filter.

#### Returns

`Value`[]

A new array containing only the non-nullish values.

***

### filterNullishMap()

> **filterNullishMap**\<`Key`, `Value`\>(`value`): `Map`\<`Key`, `Value`\>

Defined in: [collection-utils/list-utils.ts:129](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L129)

Filters out nullish values from a map and returns a new map with the non-nullish values.

#### Type Parameters

##### Key

`Key`

The type of the keys in the map.

##### Value

`Value`

The type of the values in the map.

#### Parameters

##### value

`Map`\<`Key`, `Optional`\<`Value`\>\>

The map to filter.

#### Returns

`Map`\<`Key`, `Value`\>

A new map with the non-nullish values.

***

### filterNullishSet()

> **filterNullishSet**\<`Value`\>(`value`): `Set`\<`Value`\>

Defined in: [collection-utils/list-utils.ts:101](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L101)

Filters out nullish values from a Set-like collection.

#### Type Parameters

##### Value

`Value`

The type of values in the collection.

#### Parameters

##### value

`SetLike`\<`Optional`\<`Value`\>\>

The Set-like collection to filter.

#### Returns

`Set`\<`Value`\>

A new Set containing only the non-nullish values from the input collection.

***

### getComputedValue()

> **getComputedValue**(`value`, `element`, `pseudoElt?`): `string`

Defined in: [browser/css-utils.ts:69](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/css-utils.ts#L69)

Retrieves the computed value of a CSS property for a given element.
This function can only be executed in a browser context.

#### Parameters

##### value

`string`

The CSS property to retrieve the computed value for.

##### element

`Element`

The element to retrieve the computed value from.

##### pseudoElt?

`string`

Optional. The pseudo-element to retrieve the computed value for.

#### Returns

`string`

The computed value of the CSS property.

#### Throws

if the function is executed outside of a browser context.

***

### getCssVariableName()

> **getCssVariableName**(`value`): `` `--${string}` `` \| `undefined`

Defined in: [browser/css-utils.ts:15](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/css-utils.ts#L15)

Retrieves the name of a CSS variable from a given value.

#### Parameters

##### value

`` `var(--${string})` ``

The CSS variable value.

#### Returns

`` `--${string}` `` \| `undefined`

The name of the CSS variable, or undefined if the value is not a valid CSS variable.

***

### getCssVarValue()

> **getCssVarValue**(`value`, `element?`, `pseudoElt?`): `TOrUndefined`\<`string`\>

Defined in: [browser/css-utils.ts:41](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/css-utils.ts#L41)

Retrieves the value of a CSS variable.

#### Parameters

##### value

`` `--${string}` `` \| `` `var(--${string})` ``

The CSS variable or variable name.

##### element?

`Element`

The element to get the computed value from. Defaults to `document.body`.

##### pseudoElt?

`string`

The pseudo-element to get the computed value from.

#### Returns

`TOrUndefined`\<`string`\>

The computed value of the CSS variable.

#### Throws

If the function is executed outside of a browser context.

***

### getDeviceInfo()

> **getDeviceInfo**(): `object` & `Partial`\<`RemoveFunctions`\<`Navigator`\>\> & `Partial`\<`RemoveFunctions`\<`Screen`\>\> & `Partial`\<`RemoveFunctions`\<`History`\>\> & `Partial`\<`RemoveFunctions`\<`Location`\>\>

Defined in: [browser/device-utils.ts:119](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L119)

Retrieves device information: `isMobile`, `isDesktop`, `devicePixelRatio`, and the
non-function properties of `location`, `history`, `navigator` and `screen`.
Outside a browser only `isMobile: false` and `isDesktop: false` are returned.

#### Returns

`object` & `Partial`\<`RemoveFunctions`\<`Navigator`\>\> & `Partial`\<`RemoveFunctions`\<`Screen`\>\> & `Partial`\<`RemoveFunctions`\<`History`\>\> & `Partial`\<`RemoveFunctions`\<`Location`\>\>

An object containing device information.

***

### getMobileDeviceType()

> **getMobileDeviceType**(`userAgent?`): [`MobileDevice`](#mobiledevice) \| `undefined`

Defined in: [browser/device-utils.ts:106](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L106)

Gets the type of the mobile device based on the user agent.

#### Parameters

##### userAgent?

`string`

The user agent string.

#### Returns

[`MobileDevice`](#mobiledevice) \| `undefined`

The type of the mobile device or undefined if it is not a mobile device.

***

### hasApproximately()

> **hasApproximately**\<`T`\>(`value`, `x`, `approxRange`): `boolean`

Defined in: [collection-utils/list-utils.ts:288](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L288)

Checks if a collection has approximately `x` elements, i.e. between `x - approxRange` and `x + approxRange` (inclusive).

#### Type Parameters

##### T

`T`

The type of elements in the collection.

#### Parameters

##### value

`CollectionLike`\<`T`\>

The collection to check.

##### x

`number`

The expected number of elements.

##### approxRange

`number`

The allowed deviation from `x`.

#### Returns

`boolean`

`true` if the element count is within the range, `false` otherwise.

***

### hasBetween()

> **hasBetween**\<`T`\>(`value`, `range`, `matchType?`): `boolean`

Defined in: [collection-utils/list-utils.ts:265](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L265)

Checks if the length of a collection-like value falls within a specified range.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`CollectionLike`\<`T`\>

The collection-like value to check.

##### range

\[`number`, `number`\]

The range of acceptable lengths, specified as a tuple of two numbers [start, end].

##### matchType?

`"including"` \| `"excluding"` = `'including'`

`'including'` (default) includes both ends; `'excluding'` excludes both ends.

#### Returns

`boolean`

`true` if the length of the collection-like value falls within the specified range, `false` otherwise.

***

### hasExactly()

> **hasExactly**\<`T`\>(`value`, `x`): `boolean`

Defined in: [collection-utils/list-utils.ts:255](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L255)

Checks if a collection has exactly a specified number of elements.

#### Type Parameters

##### T

`T`

The type of elements in the collection.

#### Parameters

##### value

`CollectionLike`\<`T`\>

The collection to check.

##### x

`number`

The number of elements to check for.

#### Returns

`boolean`

`true` if the collection has exactly `x` elements, `false` otherwise.

***

### hasKey()

> **hasKey**\<`T`\>(`obj`, `key`): `key is keyof T`

Defined in: [object-utils.ts:21](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L21)

Checks if an object has a specific key.

#### Type Parameters

##### T

`T` *extends* `object`

The type of the object.

#### Parameters

##### obj

`T`

The object to check.

##### key

`any`

The key to check for.

#### Returns

`key is keyof T`

A boolean indicating whether the object has the specified key.

***

### hasLessThan()

> **hasLessThan**\<`T`\>(`value`, `x`, `equals?`): `boolean`

Defined in: [collection-utils/list-utils.ts:240](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L240)

Checks if the given collection has less than a specified number of elements.

#### Type Parameters

##### T

`T`

The type of elements in the collection.

#### Parameters

##### value

`CollectionLike`\<`T`\>

The collection to check.

##### x

`number`

The maximum number of elements allowed.

##### equals?

`boolean` = `false`

Optional. If true, includes collections with exactly x elements.

#### Returns

`boolean`

True if the collection has less than x elements (or x elements if equals is true), false otherwise.

***

### hasMoreThan()

> **hasMoreThan**\<`T`\>(`value`, `x`, `equals?`): `boolean`

Defined in: [collection-utils/list-utils.ts:224](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L224)

Checks if a collection has more than a specified number of elements.

#### Type Parameters

##### T

`T`

The type of elements in the collection.

#### Parameters

##### value

`CollectionLike`\<`T`\>

The collection to check.

##### x

`number`

The number of elements to compare against.

##### equals?

`boolean` = `false`

Optional. If true, includes the case where the collection has exactly x elements.

#### Returns

`boolean`

True if the collection has more than x elements (or exactly x elements if equals is true), false otherwise.

***

### identity()

> **identity**\<`T`\>(`value`): `T`

Defined in: [function-utils.ts:23](https://github.com/ok-98/only-utils/blob/main/lib/utils/function-utils.ts#L23)

Returns the input value as is.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`T`

The value to be returned.

#### Returns

`T`

The input value.

***

### identityFunc()

> **identityFunc**\<`T`, `R`\>(`func`): `T`

Defined in: [function-utils.ts:33](https://github.com/ok-98/only-utils/blob/main/lib/utils/function-utils.ts#L33)

A utility function that returns the input function itself.

#### Type Parameters

##### T

`T` *extends* (...`args`) => `R`

The type of the input function.

##### R

`R`

The return type of the input function.

#### Parameters

##### func

`T`

The input function.

#### Returns

`T`

- The input function itself.

***

### isAndroid()

> **isAndroid**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:61](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L61)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isArray()

> **isArray**\<`T`\>(`value`): `value is T[]`

Defined in: [collection-utils/list-utils.ts:28](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L28)

Checks if a value is an array.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`Optional`\<`CollectionLike`\<`T`\>\>

The value to check.

#### Returns

`value is T[]`

`true` if the value is an array, `false` otherwise.

***

### isAwaited()

> **isAwaited**\<`T`\>(`value`): `value is T`

Defined in: [async-utils.ts:19](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L19)

Checks if a value is already resolved from a Promise.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`PromiseOrAwaited`\<`T`\>

The value to check.

#### Returns

`value is T`

`true` if the value is not a Promise or thenable, `false` otherwise.

***

### isBlackBerry()

> **isBlackBerry**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:64](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L64)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isBoolean()

> **isBoolean**(`value`): `value is boolean`

Defined in: [bool-utils.ts:37](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L37)

Checks if a value is a boolean.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`value is boolean`

`true` if the value is a boolean, `false` otherwise.

***

### isDefined()

> **isDefined**\<`T`\>(`value`): `value is T`

Defined in: [nullish-utils.ts:16](https://github.com/ok-98/only-utils/blob/main/lib/utils/nullish-utils.ts#L16)

Checks if a value is defined (not null or undefined).

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`Optional`\<`T`\>

The value to check.

#### Returns

`value is T`

`true` if the value is defined, `false` otherwise.

***

### isDesktop()

> **isDesktop**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:93](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L93)

Checks if the device is a desktop based on the user agent.

#### Parameters

##### userAgent?

`string`

The user agent string of the device.

#### Returns

`boolean`

A boolean value indicating whether the device is a desktop.

***

### isEmpty()

> **isEmpty**\<`Value`, `Key`\>(`value`): `boolean`

Defined in: [collection-utils/list-utils.ts:153](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L153)

Checks if a collection-like value is empty.

#### Type Parameters

##### Value

`Value`

The type of values in the collection.

##### Key

`Key` = `unknown`

The type of keys in the collection.

#### Parameters

##### value

`CollectionLike`\<`Value`, `Key`\>

The collection-like value to check.

#### Returns

`boolean`

A boolean indicating whether the collection-like value is empty.

***

### isEmptyObject()

> **isEmptyObject**\<`T`\>(`value`): `boolean`

Defined in: [object-utils.ts:30](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L30)

Checks if an object is empty: it has no own enumerable values other than `null` or `undefined`.
So `{ a: undefined }` counts as empty.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### value

`T`

The object to check.

#### Returns

`boolean`

True if the object is empty, false otherwise.

***

### isError()

> **isError**(`value`): `value is Error`

Defined in: [error.ts:53](https://github.com/ok-98/only-utils/blob/main/lib/utils/error.ts#L53)

Checks if a value is an Error.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`value is Error`

`true` if the value is an instance of `Error`, `false` otherwise.

***

### isEven()

> **isEven**(`value`): `boolean`

Defined in: [number-utils.ts:51](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L51)

Checks if a number is an even integer.

#### Parameters

##### value

`number`

The number to check.

#### Returns

`boolean`

`true` if the number is an even integer, `false` otherwise (including fractions, `NaN` and infinities).

***

### isFalse()

> **isFalse**(`value`): `boolean`

Defined in: [bool-utils.ts:21](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L21)

Checks if a value is false.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`boolean`

Returns true if the value is false, otherwise returns false.

***

### isFalsey()

> **isFalsey**(`value`): `boolean`

Defined in: [bool-utils.ts:94](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L94)

Checks if a value is falsey.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`boolean`

A boolean indicating whether the value is falsey.

***

### isFalseyValue()

> **isFalseyValue**(`value`): `boolean`

Defined in: [bool-utils.ts:54](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L54)

Checks if a value is falsey.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`boolean`

`true` if the value is falsey, `false` otherwise.

***

### isFalsyArray()

> **isFalsyArray**(`value`): `boolean`

Defined in: [bool-utils.ts:76](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L76)

Checks if the given value is a falsy array.

#### Parameters

##### value

`unknown`[]

The value to check.

#### Returns

`boolean`

`true` if the value is a falsy array, `false` otherwise.

***

### isFiniteNumber()

> **isFiniteNumber**(`value`): `value is number`

Defined in: [number-utils.ts:74](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L74)

Checks if a value is a finite number.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`value is number`

`true` if the value is a finite number, `false` otherwise.

***

### isFunction()

> **isFunction**(`value`): `value is Function`

Defined in: [function-utils.ts:43](https://github.com/ok-98/only-utils/blob/main/lib/utils/function-utils.ts#L43)

Checks if the given value is a function.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`value is Function`

True if the value is a function, otherwise false.

***

### isIEMobile()

> **isIEMobile**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:82](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L82)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isIOS()

> **isIOS**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:67](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L67)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isIPad()

> **isIPad**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:73](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L73)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isIPhone()

> **isIPhone**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:70](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L70)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isIPod()

> **isIPod**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:76](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L76)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isMap()

> **isMap**\<`T`, `R`\>(`value`): `value is Map<T, R>`

Defined in: [collection-utils/list-utils.ts:48](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L48)

Checks if the given value is an instance of Map.

#### Type Parameters

##### T

`T`

The type of the map keys.

##### R

`R`

The type of the map values.

#### Parameters

##### value

`Optional`\<`CollectionLike`\<`R`, `T`\>\>

The value to check.

#### Returns

`value is Map<T, R>`

True if the value is an instance of Map, false otherwise.

***

### isMobile()

> **isMobile**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:59](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L59)

Checks if the user agent corresponds to a mobile device.

#### Parameters

##### userAgent?

`string`

The user agent string.

#### Returns

`boolean`

A boolean indicating whether the user agent corresponds to a mobile device.

***

### isNegative()

> **isNegative**(`value`): `boolean`

Defined in: [number-utils.ts:36](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L36)

Checks if a number is negative.

#### Parameters

##### value

`number`

The number to check.

#### Returns

`boolean`

`true` if the number is negative, `false` otherwise.

***

### isNotDefined()

> **isNotDefined**\<`T`\>(`value`): `value is Nullish`

Defined in: [nullish-utils.ts:35](https://github.com/ok-98/only-utils/blob/main/lib/utils/nullish-utils.ts#L35)

Checks if a value is not defined.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`Optional`\<`T`\>

The value to check.

#### Returns

`value is Nullish`

A boolean indicating whether the value is not defined.

***

### isNumber()

> **isNumber**(`value`): `value is number`

Defined in: [number-utils.ts:66](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L66)

Checks if a value is a number.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`value is number`

`true` if the value is a number, `false` otherwise.

***

### isOdd()

> **isOdd**(`value`): `boolean`

Defined in: [number-utils.ts:58](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L58)

Checks if a number is an odd integer.

#### Parameters

##### value

`number`

The number to check.

#### Returns

`boolean`

`true` if the number is an odd integer, `false` otherwise (including fractions, `NaN` and infinities).

***

### isOperaMini()

> **isOperaMini**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:79](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L79)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isPositive()

> **isPositive**(`value`, `includingZero?`): `boolean`

Defined in: [number-utils.ts:7](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L7)

Checks if a number is positive.

#### Parameters

##### value

`number`

The number to check.

##### includingZero?

`boolean` = `true`

Optional. Specifies whether zero should be considered as a positive number. Default is true.

#### Returns

`boolean`

True if the number is positive, false otherwise.

***

### isPositiveExcludingZero()

> **isPositiveExcludingZero**(`value`): `boolean`

Defined in: [number-utils.ts:21](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L21)

Checks if a number is positive excluding zero.

#### Parameters

##### value

`number`

The number to check.

#### Returns

`boolean`

`true` if the number is positive excluding zero, `false` otherwise.

***

### isPositiveIncludingZero()

> **isPositiveIncludingZero**(`value`): `boolean`

Defined in: [number-utils.ts:28](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L28)

Checks if a number is positive, including zero.

#### Parameters

##### value

`number`

The number to check.

#### Returns

`boolean`

`true` if the number is positive or zero, `false` otherwise.

***

### isPrimitive()

> **isPrimitive**(`value`): `value is Primitive`

Defined in: [object-utils.ts:62](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L62)

Checks if a value is a Primitive type.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`value is Primitive`

Returns true if the value is a primitive type, false otherwise.

***

### isPrimitiveOrNull()

> **isPrimitiveOrNull**(`value`): `value is PrimitiveNullish`

Defined in: [object-utils.ts:79](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L79)

Checks if a value is a Primitive or null.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`value is PrimitiveNullish`

`true` if the value is a primitive or null, `false` otherwise.

***

### isPromise()

> **isPromise**\<`T`\>(`value`): `value is Promise<T>`

Defined in: [async-utils.ts:8](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L8)

Checks if a value is a Promise or another thenable (an object with a `then` method).

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`PromiseOrAwaited`\<`T`\>

The value to check.

#### Returns

`value is Promise<T>`

True if the value is a Promise or thenable, false otherwise.

***

### isSet()

> **isSet**\<`T`\>(`value`): `value is Set<T>`

Defined in: [collection-utils/list-utils.ts:37](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L37)

Checks if the given value is a Set.

#### Type Parameters

##### T

`T`

#### Parameters

##### value

`Optional`\<`CollectionLike`\<`T`\>\>

The value to check.

#### Returns

`value is Set<T>`

`true` if the value is a Set, `false` otherwise.

***

### isTrue()

> **isTrue**(`value`): `boolean`

Defined in: [bool-utils.ts:29](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L29)

Checks if the given value is true.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`boolean`

Returns true if the value is true, otherwise returns false.

***

### isTruthy()

> **isTruthy**(`value`): `boolean`

Defined in: [bool-utils.ts:86](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L86)

Checks if a value is truthy.
If the value is an array, it checks if all elements in the array are truthy.
If the value is not an array, it checks if the value itself is truthy.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`boolean`

A boolean indicating whether the value is truthy.

***

### isTruthyArray()

> **isTruthyArray**(`value`): `boolean`

Defined in: [bool-utils.ts:67](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L67)

Checks if a value is a truthy array.

#### Parameters

##### value

`unknown`[]

The value to check.

#### Returns

`boolean`

`true` if the value is a truthy array, `false` otherwise.

***

### isTruthyValue()

> **isTruthyValue**(`value`): `boolean`

Defined in: [bool-utils.ts:60](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L60)

Checks if a value is truthy.

#### Parameters

##### value

`unknown`

The value to check.

#### Returns

`boolean`

`true` if the value is truthy, `false` otherwise.

***

### isType()

> **isType**\<`T`\>(`value`, `typeChecker`): `value is T`

Defined in: [object-utils.ts:106](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L106)

Checks if a value matches a specific type.

#### Type Parameters

##### T

`T`

The type to check against.

#### Parameters

##### value

`unknown`

The value to check.

##### typeChecker

`SimpleFunction`\<`unknown`, `boolean`\>

A function that checks if the value matches the specified type.

#### Returns

`value is T`

True if the value matches the specified type, false otherwise.

***

### isUrlValid()

> **isUrlValid**(`value`): `boolean`

Defined in: [url-utils.ts:29](https://github.com/ok-98/only-utils/blob/main/lib/utils/url-utils.ts#L29)

Checks if a URL is valid.

#### Parameters

##### value

`string` \| `URL`

The URL to validate.

#### Returns

`boolean`

A boolean indicating whether the URL is valid or not.

***

### isWPDesktop()

> **isWPDesktop**(`userAgent?`): `boolean`

Defined in: [browser/device-utils.ts:85](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/device-utils.ts#L85)

#### Parameters

##### userAgent?

`string`

#### Returns

`boolean`

***

### isZero()

> **isZero**(`value`): `value is 0`

Defined in: [number-utils.ts:44](https://github.com/ok-98/only-utils/blob/main/lib/utils/number-utils.ts#L44)

Checks if a given number is zero.

#### Parameters

##### value

`number`

The number to check.

#### Returns

`value is 0`

`true` if the number is zero, `false` otherwise.

***

### mapAsync()

> **mapAsync**\<`T`, `R`\>(`array`, `fn`): `Promise`\<`R`[]\>

Defined in: [async-utils.ts:116](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L116)

Asynchronously applies a function to each element in an array and returns an array of the results.

#### Type Parameters

##### T

`T`

The type of the elements in the input array.

##### R

`R`

The type of the elements in the resulting array.

#### Parameters

##### array

`T`[]

The input array.

##### fn

(`value`) => `PromiseOrAwaited`\<`R`\>

The function to apply to each element in the array.

#### Returns

`Promise`\<`R`[]\>

A promise that resolves to an array of the results.

***

### mapLimit()

> **mapLimit**\<`T`, `R`\>(`array`, `limit`, `fn`): `Promise`\<`R`[]\>

Defined in: [async-utils.ts:173](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L173)

Maps an array with an async function, running at most `limit` calls at a time.
Results keep the input order. On the first rejection it rejects with that error
and starts no further calls (calls already running are not cancelled).

#### Type Parameters

##### T

`T`

The type of the elements in the input array.

##### R

`R`

The type of the elements in the resulting array.

#### Parameters

##### array

readonly `T`[]

The input array.

##### limit

`number`

The maximum number of concurrent calls (a positive number; `Infinity` runs all at once).

##### fn

(`value`, `index`) => `PromiseOrAwaited`\<`R`\>

The function to apply to each element, with its index.

#### Returns

`Promise`\<`R`[]\>

A promise that resolves to an array of the results.

#### Throws

If `limit` is not at least 1.

***

### mapRecursiveArray()

> **mapRecursiveArray**\<`T`, `R`\>(`value`, `mapper`): `RecursiveArray`\<`R`\>

Defined in: [collection-utils/list-utils.ts:200](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L200)

Recursively maps the elements of an array or a nested array using a mapper function.

#### Type Parameters

##### T

`T`

The type of the elements in the input array.

##### R

`R`

The type of the elements in the output array.

#### Parameters

##### value

`RecursiveArray`\<`T`\>

The input array or nested array to be mapped.

##### mapper

(`v`) => `R`

The function used to map each element of the array.

#### Returns

`RecursiveArray`\<`R`\>

- The resulting array with mapped elements.

***

### negate()

> **negate**(`value`): `boolean`

Defined in: [bool-utils.ts:46](https://github.com/ok-98/only-utils/blob/main/lib/utils/bool-utils.ts#L46)

Negates a boolean value.

#### Parameters

##### value

`boolean`

The boolean value to negate.

#### Returns

`boolean`

The negated boolean value.

***

### nonEmpty()

> **nonEmpty**\<`Value`, `Key`\>(`value`): `boolean`

Defined in: [collection-utils/list-utils.ts:177](https://github.com/ok-98/only-utils/blob/main/lib/utils/collection-utils/list-utils.ts#L177)

Checks if a collection is non-empty.

#### Type Parameters

##### Value

`Value`

##### Key

`Key` = `unknown`

#### Parameters

##### value

`CollectionLike`\<`Value`, `Key`\>

The collection to check.

#### Returns

`boolean`

`true` if the collection is non-empty, `false` otherwise.

***

### parallel()

> **parallel**\<`T`\>(...`fns`): `Promise`\<`T`[]\>

Defined in: [async-utils.ts:154](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L154)

Executes multiple asynchronous functions in parallel and returns an array of their results.

#### Type Parameters

##### T

`T`

#### Parameters

##### fns

...(() => `PromiseOrAwaited`\<`T`\>)[]

The asynchronous functions to execute.

#### Returns

`Promise`\<`T`[]\>

A promise that resolves to an array of the results of the executed functions.

***

### quote()

> **quote**(`value`, `quotation?`): `string`

Defined in: [string-utils.ts:23](https://github.com/ok-98/only-utils/blob/main/lib/utils/string-utils.ts#L23)

Adds quotation marks around a string value.

#### Parameters

##### value

`string`

The string value to be quoted.

##### quotation?

`Quotation` = `'"'`

The quotation mark to be used (default: ").

#### Returns

`string`

The quoted string.

***

### replaceTabs()

> **replaceTabs**(`value`, `numberOfSpaces?`): `string`

Defined in: [string-utils.ts:55](https://github.com/ok-98/only-utils/blob/main/lib/utils/string-utils.ts#L55)

Replaces all occurrences of tabs in a string with a specified number of spaces.

#### Parameters

##### value

`string`

The string to be processed.

##### numberOfSpaces?

`number` = `1`

The number of spaces to replace each tab with. Defaults to 1.

#### Returns

`string`

The modified string with tabs replaced by spaces.

***

### retry()

> **retry**\<`R`\>(`options`, `fn`, ...`funcProps`): `Promise`\<`R`\>

Defined in: [async-utils.ts:78](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L78)

Calls the provided function until it succeeds, making at most `attempts` attempts (always at least one).

#### Type Parameters

##### R

`R` = `void`

The return type of the function being retried.

#### Parameters

##### options

`number` \| [`RetryOptions`](#retryoptions)

The maximum number of attempts, or [RetryOptions](#retryoptions) with a delay between attempts and a retry predicate.

##### fn

`AsyncFunctionOrNot`\<`AnyFunction`\<`R`\>\>

The function to be retried.

##### funcProps

...`any`[]

The parameters to be passed to the function.

#### Returns

`Promise`\<`R`\>

A promise that resolves with the result of the function.

#### Throws

"Maximum number of retries reached", with the last error as its `cause`; or the error itself when `shouldRetry` returns `false`.

***

### sleep()

> **sleep**(`ms`): `Promise`\<`void`\>

Defined in: [async-utils.ts:28](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L28)

Pauses the execution for a specified amount of time.

#### Parameters

##### ms

`number`

The number of milliseconds to sleep.

#### Returns

`Promise`\<`void`\>

A Promise that resolves after the specified time has elapsed.

***

### toCssVar()

> **toCssVar**(`value`): `` `var(--${string})` ``

Defined in: [browser/css-utils.ts:31](https://github.com/ok-98/only-utils/blob/main/lib/utils/browser/css-utils.ts#L31)

Converts a CSS variable name to a CSS variable.

#### Parameters

##### value

`` `--${string}` ``

The CSS variable name.

#### Returns

`` `var(--${string})` ``

The CSS variable.

***

### toDate()

> **toDate**(`input`): `Date` \| `undefined`

Defined in: [date-utils.ts:7](https://github.com/ok-98/only-utils/blob/main/lib/utils/date-utils.ts#L7)

Converts a value to a Date.

#### Parameters

##### input

`string` \| `number` \| `Date`

A date string, a timestamp in milliseconds, or a `Date`.

#### Returns

`Date` \| `undefined`

A new `Date`, or `undefined` if the input is not a valid date.

***

### toUrl()

> **toUrl**(`value`, `base?`): `TOrUndefined`\<`URL`\>

Defined in: [url-utils.ts:17](https://github.com/ok-98/only-utils/blob/main/lib/utils/url-utils.ts#L17)

Converts a value to a URL object.

#### Parameters

##### value

`string` \| `URL`

The value to convert to a URL.

##### base?

`string` \| `URL`

The base URL to resolve against (optional).

#### Returns

`TOrUndefined`\<`URL`\>

The URL object if the conversion is successful, otherwise undefined.

***

### transformIfDefined()

> **transformIfDefined**\<`T`, `R`\>(`value`, `mapper`): `TOrUndefined`\<`R`\>

Defined in: [nullish-utils.ts:74](https://github.com/ok-98/only-utils/blob/main/lib/utils/nullish-utils.ts#L74)

Transforms the value if it is defined using the provided mapper function.
If the value is undefined or null, the result will also be undefined.

#### Type Parameters

##### T

`T`

##### R

`R`

#### Parameters

##### value

`Optional`\<`T`\>

The value to transform.

##### mapper

`SimpleFunction`\<`T`, `R`\>

The function used to transform the value.

#### Returns

`TOrUndefined`\<`R`\>

The transformed value if the original value is defined, otherwise undefined.

***

### tryCatchOrUndefined()

> **tryCatchOrUndefined**\<`Func`\>(`fn`, `catchFn?`): (...`params`) => `ReturnType`\<`Func`\> \| `undefined`

Defined in: [error.ts:9](https://github.com/ok-98/only-utils/blob/main/lib/utils/error.ts#L9)

Wraps a function so that it returns `undefined` instead of throwing.

#### Type Parameters

##### Func

`Func` *extends* (...`args`) => `any`

#### Parameters

##### fn

`Func`

The function to wrap.

##### catchFn?

(`e`) => `void`

Optional. Called with the thrown error.

#### Returns

A function with the same parameters that returns the result of `fn`, or `undefined` if it threw.

(...`params`) => `ReturnType`\<`Func`\> \| `undefined`

***

### tryCatchOrUndefinedAsync()

> **tryCatchOrUndefinedAsync**\<`Func`\>(`fn`, `catchFn?`): (...`params`) => `Promise`\<`Awaited`\<`ReturnType`\<`Func`\>\> \| `undefined`\>

Defined in: [error.ts:31](https://github.com/ok-98/only-utils/blob/main/lib/utils/error.ts#L31)

Wraps an async function so that it resolves to `undefined` instead of rejecting.

#### Type Parameters

##### Func

`Func` *extends* (...`args`) => `any`

#### Parameters

##### fn

`Func`

The async function to wrap.

##### catchFn?

(`e`) => `void`

Optional. Called with the thrown error.

#### Returns

A function with the same parameters that resolves to the result of `fn`, or `undefined` if it threw or rejected.

(...`params`) => `Promise`\<`Awaited`\<`ReturnType`\<`Func`\>\> \| `undefined`\>

***

### typedEntries()

> **typedEntries**\<`T`\>(`obj`): [`Entries`](#entries)\<`T`\>[]

Defined in: [object-utils.ts:163](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L163)

`Object.entries` typed with the object's keys and value types.

Types are structural, so an object may have more keys at runtime than its type lists.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### obj

`T`

The object to read the entries of.

#### Returns

[`Entries`](#entries)\<`T`\>[]

The object's own enumerable string-keyed `[key, value]` pairs.

***

### typedFromEntries()

> **typedFromEntries**\<`E`\>(`entries`): [`FromEntries`](#fromentries)\<`E`\>

Defined in: [object-utils.ts:172](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L172)

`Object.fromEntries` that keeps the keys and value types of the pairs.

#### Type Parameters

##### E

`E` *extends* readonly (readonly \[`PropertyKey`, `unknown`\])[]

#### Parameters

##### entries

`E`

The `[key, value]` pairs.

#### Returns

[`FromEntries`](#fromentries)\<`E`\>

An object with a property for each pair.

***

### typedKeys()

> **typedKeys**\<`T`\>(`obj`): `Extract`\<keyof `T`, `string`\>[]

Defined in: [object-utils.ts:152](https://github.com/ok-98/only-utils/blob/main/lib/utils/object-utils.ts#L152)

`Object.keys` typed with the object's keys instead of `string`.

Types are structural, so an object may have more keys at runtime than its type lists.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### obj

`T`

The object to read the keys of.

#### Returns

`Extract`\<keyof `T`, `string`\>[]

The object's own enumerable string keys.

***

### undefinedToEmptyString()

> **undefinedToEmptyString**(`value`): `string`

Defined in: [string-utils.ts:46](https://github.com/ok-98/only-utils/blob/main/lib/utils/string-utils.ts#L46)

Converts an optional string value to an empty string if it is undefined.

#### Parameters

##### value

`Optional`\<`string`\>

The optional string value to convert.

#### Returns

`string`

The converted string value, or an empty string if the value is undefined.

***

### withTimeout()

> **withTimeout**\<`T`\>(`promise`, `ms`, `message?`): `Promise`\<`T`\>

Defined in: [async-utils.ts:209](https://github.com/ok-98/only-utils/blob/main/lib/utils/async-utils.ts#L209)

Rejects if a promise does not settle within `ms` milliseconds.
The original promise keeps running; only the wait is cut short.

#### Type Parameters

##### T

`T`

#### Parameters

##### promise

`PromiseLike`\<`T`\>

The promise (or thenable) to wait for.

##### ms

`number`

The timeout in milliseconds.

##### message?

`string` = `...`

Optional. The message of the timeout error.

#### Returns

`Promise`\<`T`\>

A promise that settles like `promise`, or rejects with an `Error` named `'TimeoutError'` after `ms`.

## References

### hasApproximatly

Renames and re-exports [hasApproximately](#hasapproximately)

***

### wait

Renames and re-exports [sleep](#sleep)
