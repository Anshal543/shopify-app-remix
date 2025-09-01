import {
  extension,
  BlockStack,
  ChoiceList,
  TextField,
} from "@shopify/ui-extensions/checkout";

// Define cart attribute keys
const RADIO_SELECTION_KEY = "custom_option_selected";
const NAME_KEY = "custom_name";
const EMAIL_KEY = "custom_email";
const PHONE_KEY = "custom_phone";

export default extension("purchase.checkout.block.render", (root, api) => {
  let selectedOption: string | undefined = undefined;
  let nameValue = "";
  let emailValue = "";
  let phoneValue = "";

  function renderUI() {
    // Use replaceChildren to clear all children in Shopify UI Extensions
    root.replaceChildren();

    // Radio choices
    const radioChoices = root.createComponent(
      ChoiceList,
      {
        name: "options",
        value: selectedOption ? [selectedOption] : [],
        onChange: async (value: string[]) => {
          selectedOption = value[0];
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: RADIO_SELECTION_KEY,
            value: selectedOption,
          });
          renderUI();
        },
      },
      [
        root.createComponent("BlockStack", {}, [
          root.createComponent(
            "Choice",
            { id: "option1", value: "Option 1" },
            "Option 1",
          ),
          root.createComponent(
            "Choice",
            { id: "option2", value: "Option 2" },
            "Option 2",
          ),
          root.createComponent(
            "Choice",
            { id: "option3", value: "Option 3" },
            "Option 3",
          ),
        ]),
      ],
    );

    const children: any[] = [
      root.createComponent(
        "Text",
        { appearance: "subdued" },
        "Choose an option",
      ),
      radioChoices,
    ];

    if (selectedOption === "option1") {
      // Show three unique fields for option 1
      const inputA = root.createComponent(TextField, {
        label: "Option 1 - Field A",
        value: nameValue,
        onChange: async (val: string) => {
          nameValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: NAME_KEY,
            value: nameValue,
          });
        },
      });
      const inputB = root.createComponent(TextField, {
        label: "Option 1 - Field B",
        value: emailValue,
        onChange: async (val: string) => {
          emailValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: EMAIL_KEY,
            value: emailValue,
          });
        },
      });
      const inputC = root.createComponent(TextField, {
        label: "Option 1 - Field C",
        value: phoneValue,
        onChange: async (val: string) => {
          phoneValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: PHONE_KEY,
            value: phoneValue,
          });
        },
      });
      children.push(
        root.createComponent(BlockStack, { spacing: "tight" }, [
          inputA,
          inputB,
          inputC,
        ]),
      );
    } else if (selectedOption === "option2") {
      // Show three unique fields for option 2
      const inputD = root.createComponent(TextField, {
        label: "Option 2 - Field D",
        value: nameValue,
        onChange: async (val: string) => {
          nameValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: NAME_KEY,
            value: nameValue,
          });
        },
      });
      const inputE = root.createComponent(TextField, {
        label: "Option 2 - Field E",
        value: emailValue,
        onChange: async (val: string) => {
          emailValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: EMAIL_KEY,
            value: emailValue,
          });
        },
      });
      const inputF = root.createComponent(TextField, {
        label: "Option 2 - Field F",
        value: phoneValue,
        onChange: async (val: string) => {
          phoneValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: PHONE_KEY,
            value: phoneValue,
          });
        },
      });
      children.push(
        root.createComponent(BlockStack, { spacing: "tight" }, [
          inputD,
          inputE,
          inputF,
        ]),
      );
    } else if (selectedOption === "option3") {
      // Show three unique fields for option 3
      const inputG = root.createComponent(TextField, {
        label: "Option 3 - Field G",
        value: nameValue,
        onChange: async (val: string) => {
          nameValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: NAME_KEY,
            value: nameValue,
          });
        },
      });
      const inputH = root.createComponent(TextField, {
        label: "Option 3 - Field H",
        value: emailValue,
        onChange: async (val: string) => {
          emailValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: EMAIL_KEY,
            value: emailValue,
          });
        },
      });
      const inputI = root.createComponent(TextField, {
        label: "Option 3 - Field I",
        value: phoneValue,
        onChange: async (val: string) => {
          phoneValue = val;
          await api.applyAttributeChange({
            type: "updateAttribute",
            key: PHONE_KEY,
            value: phoneValue,
          });
        },
      });
      children.push(
        root.createComponent(BlockStack, { spacing: "tight" }, [
          inputG,
          inputH,
          inputI,
        ]),
      );
    }

    root.appendChild(
      root.createComponent(BlockStack, { spacing: "loose" }, children),
    );
  }

  renderUI();
});
