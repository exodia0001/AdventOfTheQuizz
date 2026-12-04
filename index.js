import { QUESTIONS } from "./questions.js";
import { hand_math_sequece, handle_decode_message, handle_crack_pin } from "./helpers.js";

const curr_level_header = document.getElementById("curr-lvl-header");

const question_ui_section = document.getElementById("question-section");

const hint_message_html = document.getElementById("hint-message");

const answer_inp = document.getElementById("answer-inp");

const submit_answer_btn = document.getElementById("submit-answer-btn");

const result_message_paragraph = document.getElementById("result-message");

let curr_level = 0;

let level_answer = "";

let level_hint = "";

let curr_tries = 0;

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function display_hint() {
    hint_message_html.innerText = `Hint: ${level_hint}`;
}

function hide_hint() {
    hint_message_html.innerText = "";
}

async function get_current_level() {
    let last_level = localStorage.getItem("curr_level");

    if (last_level) {
        curr_level = parseInt(last_level);
    }

}

function setup_curr_question_ui(question) {
    let type = question["type"];

    question_ui_section.innerHTML = "";

    if (type === "math_sequence") {
        let question_text = question["question"];

        let sequence = question["sequence"];

        hand_math_sequece(question_ui_section, sequence, question_text);
    }
    else if (type === "crack_the_pin") {
        let pin_clues = question["pin_clues"];

        let question_text = question["question"];

        handle_crack_pin(question_ui_section, pin_clues, question_text);
    }
    else if (type === "decode_message") {
        let encoded_str = question["encoded_str"];

        let question_text = question["question"];

        handle_decode_message(question_ui_section, encoded_str, question_text);
    }
}

function setup_curr_level() {
    curr_level_header.innerText = `Level: ${curr_level + 1}`;

    curr_tries = 0;

    hide_hint();

    let curr_level_question = QUESTIONS[curr_level];

    setup_curr_question_ui(curr_level_question);

    level_answer = curr_level_question["answer"];

    level_hint = curr_level_question?.hint;

    console.log(level_hint);
}


async function flash_message(message, color) {
    result_message_paragraph.style.color = color;

    result_message_paragraph.innerText = message;

    await sleep(1000);

    result_message_paragraph.innerText = "";

}

async function check_if_answer_is_correct() {
    let user_answer = answer_inp.value;

    if (!user_answer) {
        return;
    }

    submit_answer_btn.disabled = true;

    if (user_answer == level_answer) {
        await flash_message("Correct Answer", "green");
        
        answer_inp.value = "";

        curr_level++;

        if (curr_level >= QUESTIONS.length) {
            window.location.href = "game_over.html";
        }
        else {
            localStorage.setItem("curr_level", curr_level);
            setup_curr_level();
            submit_answer_btn.disabled = false;
        }
    }
    else {
        await flash_message("Wrong Answer", "red");
        submit_answer_btn.disabled = false;
        curr_tries++;

        if (curr_tries == 3 && level_hint) {
            display_hint();
        }
    }
}

answer_inp.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        submit_answer_btn.click();
    }
})

submit_answer_btn.addEventListener("click", function() {
    check_if_answer_is_correct();
})

await get_current_level();
setup_curr_level();