
  import os
import time
import psutil
import torch
import pandas as pd
from sklearn.metrics import accuracy_score, f1_score, precision_score, recall_score
from datasets import Dataset
from transformers import DistilBertTokenizerFast, DistilBertForSequenceClassification, Trainer, TrainingArguments

class TextClassifierProject:
    def __init__(self, base_path):
        self.base_path = base_path
        self.train_csv = os.path.join(base_path, "train.csv")
        self.test_csv = os.path.join(base_path, "test.csv")
        self.dataset_b_csv = os.path.join(base_path, "dataset_B.csv")
        self.dataset_b_labeled_csv = os.path.join(base_path, "dataset_B_labeled.csv")
        self.model_base_path = os.path.join(base_path, "model_base")
        self.model_finetuned_path = os.path.join(base_path, "model_finetuned")
        self.tokenizer = DistilBertTokenizerFast.from_pretrained('distilbert-base-uncased')

    def load_data(self):
        self.train_df = pd.read_csv(self.train_csv)
        self.test_df = pd.read_csv(self.test_csv)
        self.dataset_B = pd.read_csv(self.dataset_b_csv)
        print("Train sample:")
        print(self.train_df.head())
        print("Test sample:")
        print(self.test_df.head())
        print("Dataset B sample:")
        print(self.dataset_B.head())

    def df_to_dataset(self, df, text_col='text', label_col='label'):
        return Dataset.from_pandas(df[[text_col, label_col]])

    def tokenize_batch(self, batch):
        return self.tokenizer(batch['text'], padding=True, truncation=True)

    def train_model(self, train_dataset, eval_dataset, output_dir, epochs=3):
        model = DistilBertForSequenceClassification.from_pretrained(
            'distilbert-base-uncased', num_labels=len(train_dataset.unique('label'))
        )

        train_dataset = train_dataset.map(self.tokenize_batch, batched=True)
        eval_dataset = eval_dataset.map(self.tokenize_batch, batched=True)
        train_dataset.set_format('torch', columns=['input_ids', 'attention_mask', 'label'])
        eval_dataset.set_format('torch', columns=['input_ids', 'attention_mask', 'label'])

        training_args = TrainingArguments(
            output_dir=output_dir,
            num_train_epochs=epochs,
            per_device_train_batch_size=16,
            per_device_eval_batch_size=32,
            evaluation_strategy="epoch",
            save_strategy="epoch",
            logging_strategy="epoch",
            learning_rate=5e-5,
            weight_decay=0.01,
            save_total_limit=1,
            fp16=True,
            disable_tqdm=False
        )

        def compute_metrics(pred):
            labels = pred.label_ids
            preds = pred.predictions.argmax(-1)
            return {
                'accuracy': accuracy_score(labels, preds),
                'f1': f1_score(labels, preds, average='weighted'),
                'precision': precision_score(labels, preds, average='weighted'),
                'recall': recall_score(labels, preds, average='weighted')
            }

        trainer = Trainer(
            model=model,
            args=training_args,
            train_dataset=train_dataset,
            eval_dataset=eval_dataset,
            compute_metrics=compute_metrics
        )

        start_train = time.time()
        trainer.train()
        train_time = time.time() - start_train

        start_pred = time.time()
        preds = trainer.predict(eval_dataset)
        pred_time = (time.time() - start_pred) / 1000

        memory = psutil.Process().memory_info().rss / 1024**2

        metrics = preds.metrics
        metrics['train_time_s'] = train_time
        metrics['pred_time_s_per_1000'] = pred_time
        metrics['memory_MB'] = memory

        trainer.save_model(output_dir)
        return metrics, model

    def run_pipeline(self):
        self.load_data()
        train_dataset = self.df_to_dataset(self.train_df)
        test_dataset = self.df_to_dataset(self.test_df)
        metrics_base, model_base = self.train_model(train_dataset, test_dataset, self.model_base_path)
        print("Базова модель метрики:", metrics_base)

        if os.path.exists(self.dataset_b_labeled_csv):
            dataset_B_labeled = pd.read_csv(self.dataset_b_labeled_csv)
        else:
            self.dataset_B['label'] = llm_label(self.dataset_B['text'])
            dataset_B_labeled = self.dataset_B

        train_extended_df = pd.concat([self.train_df, dataset_B_labeled], ignore_index=True)
        train_extended_dataset = self.df_to_dataset(train_extended_df)
        metrics_finetuned, model_finetuned = self.train_model(
            train_extended_dataset, test_dataset, self.model_finetuned_path
        )
        print("Донавчена модель метрики:", metrics_finetuned)


if __name__ == "__main__":
    base_path = "/Users/Anastasia/diploma/model"
    project = TextClassifierProject(base_path)
    project.run_pipeline()
