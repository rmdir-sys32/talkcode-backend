import axios from "axios";

export const judgeExecute = async (
	code: string,
	languageId: number,
	stdin: string,
	expected: string,
) => {
	const { data } = await axios.post(
		"https://ce.judge0.com/submissions?wait=true",
		{
			source_code: Buffer.from(code).toString("base64"),
			language_id: languageId,
			stdin: Buffer.from(stdin).toString("base64"),
			expected_output: Buffer.from(expected).toString("base64"),
		},
		{
			params: { base64_encoded: "true" },
		},
	);
	return data;
};
