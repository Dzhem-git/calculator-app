import { useState } from 'react';
import styles from './App.module.css';

export const App = () => {
	const [operand1, setOperand1] = useState('0');
	const [operand2, setOperand2] = useState('');
	const [operator, setOperator] = useState('');
	const [isResult, setIsResult] = useState(false);

	const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

	const result = operand1 + operator + operand2;

	return (
		<div className={styles.app}>
			<div className={`${styles.screen} ${isResult ? styles.resultScreen : ''}`}>
				{result}
			</div>

			<div className={styles.buttons}>
				<div className={styles.number}>
					{nums.map((num) => (
						<button
							key={num}
							className={`${styles.button} ${num === 0 ? styles.zero : ''}`}
							onClick={() => {
								setOperand1((preview1) => {
									if (isResult) {
										setIsResult(false);
										setOperator('');
										setOperand2('');
										return String(num);
									}

									if (operator === '') {
										return preview1 === '0'
											? String(num)
											: preview1 + num;
									}

									setOperand2((preview2) =>
										preview2 === '' || preview2 === '0'
											? String(num)
											: preview2 + num,
									);

									return preview1;
								});
							}}
						>
							{num}
						</button>
					))}
				</div>

				<div className={styles.dividerVertical}></div>

				<div className={styles.action}>
					<button
						className={styles.button}
						onClick={() => {
							setOperand1('0');
							setOperand2('');
							setOperator('');
							setIsResult(false);
						}}
					>
						C
					</button>

					<button
						className={styles.button}
						onClick={() => {
							if (operand2 !== '') return;
							setOperator('+');
							setIsResult(false);
						}}
					>
						+
					</button>

					<button
						className={styles.button}
						onClick={() => {
							if (operand2 !== '') return;
							setOperator('-');
							setIsResult(false);
						}}
					>
						-
					</button>

					<button
						className={styles.button}
						onClick={() => {
							if (operand2 !== '') {
								let res = 0;
								switch (operator) {
									case '+':
										res = Number(operand1) + Number(operand2);
										break;
									case '-':
										res = Number(operand1) - Number(operand2);
										break;
									default:
										return;
								}
								setOperand1(String(res));
								setOperand2('');
								setOperator('');
								setIsResult(true);
							}
						}}
					>
						=
					</button>
				</div>
			</div>
		</div>
	);
};
