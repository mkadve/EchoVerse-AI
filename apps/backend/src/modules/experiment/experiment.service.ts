import { Injectable } from '@nestjs/common';

@Injectable()
export class ExperimentService {
  private readonly experiments: Array<Record<string, unknown>> = [];

  list() {
    return this.experiments;
  }

  create(body: Record<string, unknown>) {
    const experiment = { id: `exp_${Date.now()}`, ...body };
    this.experiments.push(experiment);
    return experiment;
  }
}
