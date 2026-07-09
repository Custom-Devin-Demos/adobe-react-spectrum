/*
 * Copyright 2026 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

import * as React from 'react';

let actImpl = React.act;

export const act: typeof actImpl = fn => {
  // only wrap in act if in test environment, breaks vite browser test if test utils are used otherwise
  if (
    // @ts-ignore
    typeof IS_REACT_ACT_ENVIRONMENT === 'boolean'
      ? // @ts-ignore
        IS_REACT_ACT_ENVIRONMENT
      : typeof jest !== 'undefined'
  ) {
    return actImpl(fn);
  }
  return fn();
};
