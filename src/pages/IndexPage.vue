<template>
  <q-page class="q-pa-md">
    <!-- Заголовок -->
    <div class="text-h5 q-mb-md">PrimeVue Full Components Test</div>

    <!-- Buttons -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Buttons</div>
      <div class="row q-gutter-sm">
        <PButton label="Primary" />
        <PButton label="Secondary" severity="secondary" />
        <PButton label="Success" severity="success" />
        <PButton label="Warning" severity="warning" />
        <PButton label="Help" severity="help" />
        <PButton label="Danger" severity="danger" />
      </div>
      <div class="row q-gutter-sm q-mt-sm">
        <PButton label="With Icon" icon="pi pi-check" />
        <PButton label="Loading" loading />
        <PButton icon="pi pi-star" />
      </div>
    </div>

    <!-- Form Inputs -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Form Inputs</div>
      <div class="row q-gutter-md">
        <div class="col-12">
          <PInputText v-model="inputText" placeholder="Text Input" class="w-full" />
        </div>
        <div class="col-12">
          <PTextarea v-model="textarea" rows="3" placeholder="Textarea" class="w-full" />
        </div>
        <div class="col-12">
          <PInputNumber v-model="inputNumber" mode="decimal" placeholder="Number Input" class="w-full" />
        </div>
      </div>
    </div>

    <!-- Checkbox & Switch -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Toggle Controls</div>
      <div class="row q-gutter-md items-center">
        <PCheckbox v-model="checkbox" binary />
        <span>Checkbox: {{ checkbox }}</span>
      </div>
      <div class="row q-gutter-md items-center q-mt-sm">
        <PInputSwitch v-model="switchValue" />
        <span>Switch: {{ switchValue }}</span>
      </div>
      <div class="row q-gutter-md items-center q-mt-sm">
        <PToggleButton v-model="toggleValue" onLabel="ON" offLabel="OFF" />
        <span>ToggleButton: {{ toggleValue }}</span>
      </div>
    </div>

    <!-- Radio Buttons -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Radio Buttons</div>
      <div class="row q-gutter-md items-center">
        <PRadioButton v-model="radioValue" value="Option1" />
        <span>Option 1</span>
        <PRadioButton v-model="radioValue" value="Option2" class="q-ml-md"/>
        <span>Option 2</span>
      </div>
      <div class="q-mt-sm">Selected: {{ radioValue }}</div>
    </div>

    <!-- MultiSelect -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">MultiSelect</div>
      <PMultiSelect 
        v-model="multiSelectValues" 
        :options="dropdownOptions" 
        optionLabel="name" 
        placeholder="Select multiple" 
        class="w-full"
      />
      <div class="q-mt-sm">Selected: {{ multiSelectValues.map(o => o.name).join(', ') }}</div>
    </div>

    <!-- PickList -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">PickList</div>
      <PPickList 
        v-model="pickListSource" 
        :target="pickListTarget" 
        sourceHeader="Available" 
        targetHeader="Selected" 
        :itemTemplate="pickListTemplate" 
        class="w-full"
      />
    </div>

    <!-- Dropdown -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Dropdown</div>
      <PDropdown 
        v-model="selectedOption" 
        :options="dropdownOptions" 
        optionLabel="name" 
        placeholder="Select option" 
        class="w-full" 
      />
    </div>

    <!-- Calendar -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Calendar</div>
      <PCalendar v-model="selectedDate" showIcon />
      <div class="q-mt-sm">Selected: {{ selectedDate }}</div>
    </div>

    <!-- Chips -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Chips</div>
      <PChips v-model="chipsValues" placeholder="Add values" class="w-full" />
    </div>

    <!-- Card -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Card</div>
      <PCard>
        <template #title>Card Title</template>
        <template #content>
          <p>This is a sample card content. PrimeVue cards are great for structured display.</p>
          <PButton label="Card Button" class="q-mt-md" />
        </template>
      </PCard>
    </div>

    <!-- Dialog -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Dialog</div>
      <PButton label="Show Dialog" @click="showDialog = true" />
      <PDialog 
        v-model:visible="showDialog" 
        header="Dialog Header" 
        :style="{ width: '90vw' }"
        :modal="true"
      >
        <p>This is a dialog content.</p>
        <template #footer>
          <PButton label="Cancel" severity="secondary" @click="showDialog = false" />
          <PButton label="Save" @click="showDialog = false" />
        </template>
      </PDialog>
    </div>

    <!-- Toast -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Toast Notifications</div>
      <div class="row q-gutter-sm">
        <PButton label="Success Toast" severity="success" @click="showToast('success')" />
        <PButton label="Error Toast" severity="danger" @click="showToast('error')" />
        <PButton label="Info Toast" @click="showToast('info')" />
      </div>
    </div>

    <!-- Progress -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Progress</div>
      <PProgressBar :value="progressValue" class="q-mb-md" />
      <PProgressSpinner style="width: 50px; height: 50px" />
    </div>

    <!-- DataTable -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Data Table</div>
      <PDataTable :value="tableData" class="w-full">
        <PColumn field="name" header="Name" />
        <PColumn field="age" header="Age" />
        <PColumn field="email" header="Email" />
      </PDataTable>
    </div>

    <!-- TreeTable -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">TreeTable</div>
      <PTreeTable :value="treeData" class="w-full">
        <PColumn field="name" header="Name" expander />
        <PColumn field="size" header="Size" />
        <PColumn field="type" header="Type" />
      </PTreeTable>
    </div>

    <!-- File Upload -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">File Upload</div>
      <PFileUpload name="demo[]" url="/upload" multiple />
    </div>

    <!-- Color Picker -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Color Picker</div>
      <PColorPicker v-model="colorValue" inline />
      <div class="q-mt-sm">Selected Color: {{ colorValue }}</div>
    </div>

    <!-- Messages -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Messages</div>
      <PMessage severity="info">This is an info message</PMessage>
      <PMessage severity="success" class="q-mt-sm">This is a success message</PMessage>
      <PMessage severity="warn" class="q-mt-sm">This is a warning message</PMessage>
      <PMessage severity="error" class="q-mt-sm">This is an error message</PMessage>
    </div>

    <!-- Slider -->
    <div class="q-mb-lg">
      <div class="text-subtitle2 q-mb-sm">Slider</div>
      <PSlider v-model="sliderValue" :min="0" :max="100" />
      <div>Value: {{ sliderValue }}</div>
    </div>

    <!-- Accordion -->
<PAccordion :value="['0']" multiple>
    <!-- Панель 1 -->
    <PAccordionPanel value="0">
      <PAccordionHeader>Header I</PAccordionHeader>
      <PAccordionContent>
        <p class="m-0">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
        </p>
        <PButton label="Click Me" class="q-mt-sm" />
      </PAccordionContent>
    </PAccordionPanel>

    <!-- Панель 2 -->
    <PAccordionPanel value="1">
      <PAccordionHeader>Header II</PAccordionHeader>
      <PAccordionContent>
        <p class="m-0">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium 
          doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore 
          veritatis et quasi architecto.
        </p>
        <PInputText v-model="textValue" placeholder="Type here..." class="q-mt-sm w-full" />
      </PAccordionContent>
    </PAccordionPanel>

    <!-- Панель 3 -->
    <PAccordionPanel value="2">
      <PAccordionHeader>Header III</PAccordionHeader>
      <PAccordionContent>
        <p class="m-0">
          At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis 
          praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias.
        </p>
        <PDropdown 
          v-model="selected" 
          :options="options" 
          optionLabel="name" 
          placeholder="Choose option"
          class="q-mt-sm w-full"
        />
      </PAccordionContent>
    </PAccordionPanel>
  </PAccordion>
    <PToast />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'

const toast = useToast()

// Form inputs
const inputText = ref('')
const textarea = ref('')
const inputNumber = ref(null)
const checkbox = ref(false)
const switchValue = ref(false)
const toggleValue = ref(false)
const radioValue = ref('Option1')
const selectedOption = ref(null)
const selectedDate = ref(null)
const chipsValues = ref([])
const showDialog = ref(false)
const progressValue = ref(50)
const sliderValue = ref(50)
const textValue = ref('')
const selected = ref(null)
const options = [
  { name: 'Option A', value: 'A' },
  { name: 'Option B', value: 'B' },
  { name: 'Option C', value: 'C' }
]
const multiSelectValues = ref([])


// Dropdown options
const dropdownOptions = ref([
  { name: 'Option 1', value: 1 },
  { name: 'Option 2', value: 2 },
  { name: 'Option 3', value: 3 }
])

// Table data
const tableData = ref([
  { name: 'John Doe', age: 30, email: 'john@example.com' },
  { name: 'Jane Smith', age: 25, email: 'jane@example.com' },
  { name: 'Alice Brown', age: 28, email: 'alice@example.com' },
])

// Toast function
const showToast = (severity) => {
  toast.add({
    severity,
    summary: `${severity.charAt(0).toUpperCase() + severity.slice(1)} Message`,
    detail: 'This is a sample toast message',
    life: 3000
  })
}
</script>

<style scoped>
.w-full {
  width: 100%;
}
</style>
