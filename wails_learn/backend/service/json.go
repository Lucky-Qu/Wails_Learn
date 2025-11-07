package service

import "encoding/json"

func UnmarshalJson(jsonString string) string {
	var v interface{}
	if err := json.Unmarshal([]byte(jsonString), &v); err != nil {
		return jsonString
	}
	v = decodeNestedJSON(v)
	out, err := json.MarshalIndent(v, "", "  ")
	if err != nil {
		return jsonString
	}
	return string(out)
}

func decodeNestedJSON(v interface{}) interface{} {
	switch val := v.(type) {
	case string:
		var inner interface{}
		if json.Unmarshal([]byte(val), &inner) == nil {
			return decodeNestedJSON(inner)
		}
		return val
	case []interface{}:
		for i, elem := range val {
			val[i] = decodeNestedJSON(elem)
		}
		return val
	case map[string]interface{}:
		for k, elem := range val {
			val[k] = decodeNestedJSON(elem)
		}
		return val
	default:
		return v
	}
}
