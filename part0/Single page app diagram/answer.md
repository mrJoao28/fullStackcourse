```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server:POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    Note right of browser: The user clicks the button "save" and them the browser makes a POST request to the server
    activate server
    server-->>browser: HTTP status code 201
    deactivate server

    Note right of browser: The browser add the new node to the nodes list and rendes it



```
