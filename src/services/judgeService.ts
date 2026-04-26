import axios from "axios";

export const judgeService = async (
	code: string,
	languageId: number,
	stdin: string, 
) => {
	const { data } = await axios.post(
		"https://ce.judge0.com/submissions?wait=true",
		{
			source_code:code ,
			language_id: languageId,
			stdin: Buffer.from(stdin).toString("base64"),
		},
		{
			params: {
				base64_encoded: true,
			},
		},
	);

	return data;
};
