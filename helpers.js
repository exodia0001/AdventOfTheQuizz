export function hand_math_sequece(question_container, sequence, question_text) {
    let sequence_par = document.createElement("p");

    sequence_par.innerText = sequence;

    let question_par = document.createElement("p");

    question_par.innerText = question_text;

    question_container.appendChild(sequence_par);
    question_container.appendChild(question_par);
}

export function handle_decode_message(question_container, encoded_str, question_text) {
    let encoded_str_par = document.createElement("p");

    encoded_str_par.innerText = encoded_str;

    let question_par = document.createElement("p");

    question_par.innerText = question_text;

    question_container.appendChild(encoded_str_par);

    question_container.appendChild(question_par);


}

export function handle_crack_pin(question_container, clues, question_text) {
    let clues_container = document.createElement("div");

    for (let i = 0; i < clues.length; i++) {
        let curr_clue = clues[i];

        let clue_p = document.createElement("p");

        let num_span = document.createElement("span");

        num_span.innerText = curr_clue["num"];

        num_span.classList.add("clue-num");

        clue_p.appendChild(num_span);

        let clue_text_span = document.createElement("span");

        clue_text_span.innerText = curr_clue["clue"];
    
        clue_p.appendChild(clue_text_span);

        clues_container.appendChild(clue_p);
    }
    let question_p = document.createElement("p");

    question_p.innerText = question_text

    question_container.appendChild(clues_container);

    question_container.appendChild(question_p);

}